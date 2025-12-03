import { Injectable } from '@nestjs/common';
import type { PetDto, PetSex, PetSize, PetType } from '@pawdar/shared';
import { Pet } from '../../core/database/schema';

type PetParam = Pet & {
  owner: { id: string; name: string; image: string | null };
  distance?: number;
  sightings?: any[];
};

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
        image: pet.owner.image,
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
      sex: pet.sex as PetSex,
      size: pet.size as PetSize,
      distance: pet.distance,
      sightings: pet.sightings,
    } satisfies PetDto;
  }

  public toDtoList(pets: PetParam[]) {
    return pets.map((pet) => this.toDto(pet));
  }
}
