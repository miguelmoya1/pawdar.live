import {
  PetSex,
  PetSize,
  PetStatus,
  PetType,
} from "../constants/pet.constants";

export abstract class Pet {
  readonly ownerId?: string;

  readonly name: string;
  readonly imagesUrl: string[];
  readonly description: string;

  readonly aiDescription?: string;
  readonly isUnderReview?: boolean;
  readonly reportCount?: number;
  readonly birthDate?: Date;
  readonly breed?: string;
  readonly color?: string;

  readonly status?: PetStatus;
  readonly type?: PetType;
  readonly sex?: PetSex;
  readonly size?: PetSize;

  readonly location?: {
    latitude: number;
    longitude: number;
  };
  readonly lastLocationUpdate?: Date;
  readonly geohash?: string;

  readonly createdAt?: Date;
  readonly deletedAt?: Date | null;

  protected constructor(pet: Pet) {
    this.ownerId = pet.ownerId;

    this.name = pet.name;
    this.imagesUrl = pet.imagesUrl;
    this.description = pet.description;
    this.status = pet.status;
    this.isUnderReview = pet.isUnderReview;
    this.reportCount = pet.reportCount;
    this.deletedAt = pet.deletedAt;

    this.type = pet.type;
    this.birthDate = pet.birthDate;
    this.breed = pet.breed;
    this.sex = pet.sex;
    this.color = pet.color;
    this.size = pet.size;

    this.location = pet.location;
    this.lastLocationUpdate = pet.lastLocationUpdate;
    this.geohash = pet.geohash;

    this.createdAt = pet.createdAt;
  }
}

export class PetEntity extends Pet {
  public static create(pet: Pet) {
    return new PetEntity(pet);
  }
}
