import { DatabaseRepository } from '@/core';
import { Injectable } from '@nestjs/common';
import {
  and,
  eq,
  getTableColumns,
  gt,
  inArray,
  isNull,
  or,
  sql,
} from 'drizzle-orm';
import { NewPet, Pet, pets, users } from '../../core/database/schema';

type PetWithOwner = Pet & {
  owner: {
    id: string;
    name: string;
  };
};

@Injectable()
export class PetRepository {
  constructor(private _db: DatabaseRepository) {}

  public async findNearby(latitude: number, longitude: number, radius: number) {
    // radius is in meters
    const petsWithOwners = await this._db.db
      .select({
        ...getTableColumns(pets),
        ownerId: users.id,
        ownerName: users.name,
      })
      .from(pets)
      .leftJoin(users, eq(pets.ownerId, users.id))
      .where(
        and(
          sql`ST_DWithin(
            ${pets.location},
            ST_MakePoint(${longitude}, ${latitude})::geography,
            ${radius}
          )`,
          inArray(pets.status, ['MISSING', 'FOUND']),
          or(isNull(pets.deletedAt), gt(pets.deletedAt, new Date())),
        ),
      )
      .limit(50);

    return petsWithOwners.map((pet) => ({
      ...pet,
      owner: { id: pet.ownerId!, name: pet.ownerName! },
    })) as PetWithOwner[];
  }

  public async findWithoutCoordinates() {
    const result = await this._db.db.query.pets.findMany({
      where: and(
        inArray(pets.status, ['MISSING', 'FOUND']),
        or(isNull(pets.deletedAt), gt(pets.deletedAt, new Date())),
      ),
      with: {
        owner: {
          columns: {
            id: true,
            name: true,
          },
        },
      },
      limit: 50,
    });
    return result as PetWithOwner[];
  }

  public async findById(petId: string) {
    const result = await this._db.db.query.pets.findFirst({
      where: and(
        eq(pets.id, petId),
        or(isNull(pets.deletedAt), gt(pets.deletedAt, new Date())),
      ),
      with: {
        owner: {
          columns: {
            id: true,
            name: true,
          },
        },
      },
    });
    return result as PetWithOwner | undefined;
  }

  public async findByOwnerId(ownerId: string) {
    const result = await this._db.db.query.pets.findMany({
      where: and(
        eq(pets.ownerId, ownerId),
        or(isNull(pets.deletedAt), gt(pets.deletedAt, new Date())),
      ),
      with: {
        owner: {
          columns: {
            id: true,
            name: true,
          },
        },
      },
    });
    return result as PetWithOwner[];
  }

  public async create(data: NewPet) {
    // Handle location if lat/lng are present
    const values = { ...data };
    if (values.latitude && values.longitude) {
      // We need to cast to any because customType expects string but we pass sql
      values.location =
        sql`ST_SetSRID(ST_MakePoint(${values.longitude}, ${values.latitude}), 4326)` as unknown as string;
    }

    const result = await this._db.db
      .insert(pets)
      .values(values)
      .returning()
      .then((res) => res[0]);

    // Fetch owner to return PetWithOwner
    // Or just return Pet and let service handle it?
    // The service expects Pet with owner for mapping?
    // Service: return this._petMapper.toDto(pet);
    // PetMapper likely needs owner.
    // So I should fetch it.
    return this.findById(result.id) as Promise<PetWithOwner>;
  }

  public async update(petId: string, data: Partial<NewPet>) {
    const values = { ...data };
    if (values.latitude && values.longitude) {
      values.location =
        sql`ST_SetSRID(ST_MakePoint(${values.longitude}, ${values.latitude}), 4326)` as unknown as string;
    }

    await this._db.db
      .update(pets)
      .set({ ...values, updatedAt: new Date() })
      .where(
        and(
          eq(pets.id, petId),
          or(isNull(pets.deletedAt), gt(pets.deletedAt, new Date())),
        ),
      );

    return this.findById(petId) as Promise<PetWithOwner>;
  }

  public async delete(petId: string) {
    await this._db.db
      .update(pets)
      .set({ deletedAt: new Date() })
      .where(eq(pets.id, petId));
  }

  public async restore(petId: string) {
    await this._db.db
      .update(pets)
      .set({ deletedAt: null })
      .where(eq(pets.id, petId));
  }

  public async hardDelete(petId: string) {
    await this._db.db.delete(pets).where(eq(pets.id, petId));
  }
}
