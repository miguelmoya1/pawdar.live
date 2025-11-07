import { PrismaRepository } from '@/core';
import { Injectable } from '@nestjs/common';
import { Pet } from '@prisma/generated/edge';

export type PetWithOwner = Pet & {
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
      where: { id: petId },
      include: { owner: { select: { id: true, name: true } } },
    });
  }

  public async findByOwnerId(ownerId: string) {
    return await this._prisma.pet.findMany({
      where: { ownerId },
      include: { owner: { select: { id: true, name: true } } },
    });
  }
}
