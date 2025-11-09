import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { PetDto, PetSex, PetSize, PetStatus, PetType } from '@pawdar/shared';

export abstract class Pet implements PetDto {
  public readonly id: string;
  public readonly name: string;
  public readonly imagesUrl: string[];
  public readonly birthDate: Date;
  public readonly type: PetType;
  public readonly description: string | null;
  public readonly breed: string | null;
  public readonly color: string | null;
  public readonly sex: PetSex | null;
  public readonly size: PetSize | null;
  public readonly status: PetStatus;
  public readonly latitude: number | null;
  public readonly longitude: number | null;
  public readonly reportCount: number;
  public readonly ownerId: string;
  public readonly owner: { id: string; name: string };
  public readonly createdAt: Date;
  public readonly updatedAt: Date;
  public readonly deletedAt: Date | null;

  protected constructor(pet: PetDto) {
    this.id = pet.id;
    this.name = pet.name;
    this.imagesUrl = pet.imagesUrl;
    this.birthDate = pet.birthDate;
    this.type = pet.type;
    this.description = pet.description;
    this.breed = pet.breed;
    this.color = pet.color;
    this.sex = pet.sex;
    this.size = pet.size;
    this.status = pet.status;
    this.latitude = pet.latitude;
    this.longitude = pet.longitude;
    this.reportCount = pet.reportCount;
    this.ownerId = pet.ownerId;
    this.owner = pet.owner;
    this.createdAt = pet.createdAt;
    this.updatedAt = pet.updatedAt;
    this.deletedAt = pet.deletedAt;
  }
}

export class PetEntity extends Pet {
  public readonly mainImage =
    Array.isArray(this.imagesUrl) && this.imagesUrl.length > 0
      ? this.imagesUrl[0]
      : 'imgs/sad.webp';

  public static from(pet: Pet) {
    return new PetEntity(pet);
  }

  get latLng() {
    if (this.latitude == null || this.longitude == null) {
      return { lat: 0, lng: 0 };
    }

    return {
      lat: this.latitude,
      lng: this.longitude,
    };
  }

  get location() {
    if (this.latitude == null || this.longitude == null) {
      return null;
    }
    return new GeoPoint(this.latitude, this.longitude);
  }

  public isMissing() {
    return this.status === 'MISSING';
  }

  public isFound() {
    return this.status === 'FOUND';
  }

  public isSafe() {
    return this.status === 'SAFE';
  }

  public isArchived() {
    return this.status === 'ARCHIVED_BY_MODERATOR';
  }

  public underReview() {
    // TODO: implementar cuando tengamos esa propiedad
    // return !!this.isUnderReview;
    return false;
  }

  public isDeleted() {
    return this.deletedAt != null;
  }

  public static getAvailableTypes() {
    return Object.values(PetType);
  }

  public static getAvailableSexOptions() {
    return ['MALE', 'FEMALE'] as const;
  }

  public static getAvailableSizeOptions() {
    return ['SMALL', 'MEDIUM', 'LARGE'] as const;
  }

  public static statusBgClass(status: Pet['status']) {
    switch (status) {
      case 'MISSING':
        return 'bg-[var(--mat-sys-error)] text-[var(--mat-sys-on-error)]';
      case 'FOUND':
        return 'bg-[var(--mat-sys-secondary)] text-[var(--mat-sys-on-secondary)]';
      case 'SAFE':
        return 'bg-[var(--mat-sys-secondary)] text-[var(--mat-sys-on-secondary)]';
      case 'ARCHIVED_BY_MODERATOR':
      default:
        return 'bg-[color-mix(in oklab,var(--mat-sys-outline)_35%,transparent)] text-[var(--mat-sys-on-surface-variant)]';
    }
  }

  public static statusHex(status: Pet['status']) {
    switch (status) {
      case 'MISSING':
        return '#ba1a1a'; // align closer to M3 error (fallback for non-CSS contexts)
      case 'FOUND':
        return '#4a635f'; // approximate secondary (fallback)
      case 'SAFE':
        return '#4a635f'; // approximate secondary (fallback)
      case 'ARCHIVED_BY_MODERATOR':
      default:
        return '#6b7280'; // neutral fallback
    }
  }

  public get ageYears() {
    if (this.birthDate instanceof Timestamp) {
      const now = new Date();
      const bd = this.birthDate.toDate();
      let years = now.getFullYear() - bd.getFullYear();
      const mDiff = now.getMonth() - bd.getMonth();
      if (mDiff < 0 || (mDiff === 0 && now.getDate() < bd.getDate())) {
        years--;
      }
      return Math.max(0, years);
    }
    return null;
  }
  public get ageLabel() {
    const yrs = this.ageYears;
    return yrs == null ? '-' : String(yrs);
  }
}
