import { Injectable } from '@nestjs/common';
import { PetDto } from '@pawdar/shared';
import { Pet, PetType } from '@prisma/generated/client';

type PetParam = Pet & { owner: { id: string; name: string } };

@Injectable()
export class PetMapper {
  public toDto(pet: PetParam) {
    return {
      id: pet.id,
      name: pet.name,
      type: pet.type as PetType,
      breed: pet.breed,
      birthDate: new Date(pet.birthDate),
      aiDescription: pet.aiDescription,
      aiTags: pet.aiTags,
      status: pet.status,
      createdAt: pet.createdAt,
      owner: {
        id: pet.owner.id,
        name: pet.owner.name,
      },
      imagesUrl: pet.imagesUrl,
      ownerId: pet.ownerId,
      updatedAt: pet.updatedAt,
      description: pet.description,
      color: pet.color,
      deletedAt: pet.deletedAt,
      latitude: pet.latitude,
      longitude: pet.longitude,
      reportCount: pet.reportCount,
      sex: pet.sex,
      size: pet.size,
    } satisfies PetDto;
  }

  public toDtoList(pets: PetParam[]) {
    return pets.map((pet) => this.toDto(pet));
  }
}
