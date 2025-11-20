import { PrismaRepository } from '@/core';
import { Injectable } from '@nestjs/common';
import { PetStatus } from '@pawdar/shared';
import { Pet, Prisma } from '@prisma/generated/default';

type PetWithOwner = Pet & {
  ownerId: string;
  ownerName: string;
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
          ${radius}
        )
        AND "Pet"."status" IN ('MISSING', 'FOUND')
        AND ("Pet"."deletedAt" IS NULL OR "Pet"."deletedAt" > NOW())
        LIMIT 50;
    `;

    return petsWithOwners.map((pet) => ({
      ...pet,
      owner: { id: pet.ownerId, name: pet.ownerName },
    }));
  }

  public findWithoutCoordinates() {
    return this._prisma.pet.findMany({
      where: {
        status: { in: [PetStatus.MISSING, PetStatus.FOUND] },
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
      include: { owner: { select: { id: true, name: true } } },
      take: 50,
      skip: 0,
    });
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

  public async create(data: Prisma.PetCreateInput) {
    return await this._prisma.pet.create({
      data,
      include: { owner: { select: { id: true, name: true } } },
    });
  }

  public async update(petId: string, data: Prisma.PetUpdateInput) {
    return await this._prisma.pet.update({
      where: {
        id: petId,
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
      data,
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
