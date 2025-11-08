import { PrismaRepository } from '@/core';
import { Injectable } from '@nestjs/common';
import { CreatePetDto, UpdatePetDto } from '@pawdar/shared';
import { Pet } from '@prisma/generated/index';

type PetWithOwner = Pet & {
  ownerId: string;
  ownerName: string;
};

export type CreatePetDtoParams = CreatePetDto & {
  ownerId: string;
};

@Injectable()
export class PetRepository {
  constructor(private _prisma: PrismaRepository) {}

  public async findNearby(latitude: number, longitude: number, radius: number) {
    const petsWithOwners = await this._prisma.$queryRaw<PetWithOwner[]>`
      SELECT 
        "Pet".*,
        "User"."id" AS "ownerId",
        "User"."name" AS "ownerName"
      FROM 
        "Pet"
      LEFT JOIN 
        "User" ON "Pet"."ownerId" = "User"."id"
      WHERE 
        ST_DWithin(
          "Pet"."location",
          ST_MakePoint(${longitude}, ${latitude})::geography,
          ${radius * 1000}
        )
        AND "Pet"."status" IN ('MISSING', 'FOUND');
    `;

    return petsWithOwners.map((pet) => ({
      ...pet,
      owner: { id: pet.ownerId, name: pet.ownerName },
    }));
  }

  public async findById(petId: string) {
    return await this._prisma.pet.findUnique({
      where: {
        id: petId,
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
      include: { owner: { select: { id: true, name: true } } },
    });
  }

  public async findByOwnerId(ownerId: string) {
    return await this._prisma.pet.findMany({
      where: {
        ownerId,
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
      include: { owner: { select: { id: true, name: true } } },
    });
  }

  public async create(createPetDto: CreatePetDtoParams) {
    return await this._prisma.pet.create({
      data: {
        ...createPetDto,
        birthDate: createPetDto.birthDate.toISOString(),
      },
      include: { owner: { select: { id: true, name: true } } },
    });
  }

  public async update(petId: string, updatePetDto: UpdatePetDto) {
    return await this._prisma.pet.update({
      where: {
        id: petId,
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
      data: {
        ...updatePetDto,
        birthDate: updatePetDto.birthDate.toISOString(),
      },
      include: { owner: { select: { id: true, name: true } } },
    });
  }

  public async delete(petId: string) {
    return await this._prisma.pet.update({
      where: { id: petId },
      data: { deletedAt: new Date() },
    });
  }

  public async restore(petId: string) {
    return await this._prisma.pet.update({
      where: { id: petId },
      data: { deletedAt: null },
    });
  }

  public async hardDelete(petId: string) {
    return await this._prisma.pet.delete({
      where: { id: petId },
    });
  }
}
