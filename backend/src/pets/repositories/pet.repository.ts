import {
  DatabaseRepository,
  NewPet,
  Pet,
  pets,
  sightings,
  users,
} from '@/core';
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

type PetWithOwner = Pet & {
  owner: {
    id: string;
    name: string;
    image: string | null;
  };
  distance?: number;
  sightings?: any[];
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
        ownerImage: users.image,
        distance: sql<number>`ST_Distance(
          ${pets.location},
          ST_MakePoint(${longitude}, ${latitude})::geography
        )`,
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
      owner: { id: pet.ownerId!, name: pet.ownerName!, image: pet.ownerImage },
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
            image: true,
          },
        },
      },
      limit: 50,
    });
    return result as PetWithOwner[];
  }

  public async findById(
    petId: string,
    latitude?: number | null,
    longitude?: number | null,
  ) {
    if (latitude && longitude) {
      const result = await this._db.db
        .select({
          ...getTableColumns(pets),
          ownerId: users.id,
          ownerName: users.name,
          ownerImage: users.image,
          distance: sql<number>`ST_Distance(
            ${pets.location},
            ST_MakePoint(${longitude}, ${latitude})::geography
          )`,
        })
        .from(pets)
        .leftJoin(users, eq(pets.ownerId, users.id))
        .where(
          and(
            eq(pets.id, petId),
            or(isNull(pets.deletedAt), gt(pets.deletedAt, new Date())),
          ),
        )
        .limit(1);

      if (result.length === 0) return undefined;

      const pet = result[0];

      // Fetch sightings separately for the raw SQL query path
      const petSightings = await this._db.db.query.sightings.findMany({
        where: eq(sightings.petId, petId),
        orderBy: (sightings, { desc }) => [desc(sightings.createdAt)],
        with: {
          user: {
            columns: {
              id: true,
              name: true,
              image: true,
            },
          },
        },
      });

      return {
        ...pet,
        owner: {
          id: pet.ownerId!,
          name: pet.ownerName!,
          image: pet.ownerImage,
        },
        sightings: petSightings,
      } as PetWithOwner;
    }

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
            image: true,
          },
        },
        sightings: {
          orderBy: (sightings, { desc }) => [desc(sightings.createdAt)],
          with: {
            user: {
              columns: {
                id: true,
                name: true,
                image: true,
              },
            },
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
            image: true,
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

    return this.findById(result.id) as Promise<PetWithOwner>;
  }

  public async update(petId: string, data: Partial<NewPet>) {
    const values = { ...data };
    if (values.latitude !== undefined && values.longitude !== undefined) {
      if (values.latitude === null || values.longitude === null) {
        values.location = null;
      } else {
        values.location =
          sql`ST_SetSRID(ST_MakePoint(${values.longitude}, ${values.latitude}), 4326)` as unknown as string;
      }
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
