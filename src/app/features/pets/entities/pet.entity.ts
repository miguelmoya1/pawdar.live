import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { PetSex, PetSize, PetStatus, PetType } from '../../../constants/pet_type';

export abstract class Pet {
  declare public readonly uid: string;
  declare public readonly ownerId: string;

  declare public readonly name: string;
  declare public readonly imagesUrl: string[];
  declare public readonly description: string;
  declare public readonly status: PetStatus;
  declare public readonly isUnderReview: boolean;

  declare public readonly type: PetType;
  declare public readonly birthDate?: Timestamp | null;
  declare public readonly breed: string;
  declare public readonly sex: PetSex;
  declare public readonly color: string;
  declare public readonly size: PetSize;

  declare public readonly location: GeoPoint | null;
  declare public readonly lastLocationUpdate: Timestamp | null;
  declare public readonly geohash: string | null;
  declare public readonly missingSince: Timestamp | null;
  declare public readonly deletedAt: Timestamp | null;

  declare public readonly createdAt: Timestamp;

  protected constructor(pet: Pet) {
    this.uid = pet.uid;
    this.ownerId = pet.ownerId;

    this.name = pet.name;
    this.type = pet.type;
    this.imagesUrl = pet.imagesUrl;
    this.description = pet.description;
    this.status = pet.status;
    this.isUnderReview = pet.isUnderReview ?? false;

    this.birthDate = pet.birthDate ?? null;
    this.breed = pet.breed;
    this.sex = pet.sex;
    this.color = pet.color;
    this.size = pet.size;

    this.location = pet.location ?? null;
    this.lastLocationUpdate = pet.lastLocationUpdate ?? null;
    this.geohash = pet.geohash ?? null;
    this.missingSince = pet.missingSince ?? null;
    this.deletedAt = pet.deletedAt ?? null;

    this.createdAt = pet.createdAt;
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
    if (!this.location) {
      return { lat: 0, lng: 0 };
    }

    return {
      lat: this.location.latitude,
      lng: this.location.longitude,
    };
  }

  public isMissing() {
    return this.status === 'missing';
  }

  public isFound() {
    return this.status === 'found';
  }

  public isSafe() {
    return this.status === 'safe';
  }

  public isArchived() {
    return this.status === 'archived_by_moderator';
  }

  public underReview() {
    return !!this.isUnderReview;
  }

  public isDeleted() {
    return this.deletedAt != null;
  }

  public static getAvailableTypes() {
    return Object.values(PetType);
  }

  public static getAvailableSexOptions() {
    return ['male', 'female'] as const;
  }

  public static getAvailableSizeOptions() {
    return ['small', 'medium', 'large'] as const;
  }

  public static statusBgClass(status: Pet['status']) {
    switch (status) {
      case 'missing':
        return 'bg-[var(--mat-sys-error)] text-[var(--mat-sys-on-error)]';
      case 'found':
        return 'bg-[var(--mat-sys-secondary)] text-[var(--mat-sys-on-secondary)]';
      case 'safe':
        return 'bg-[var(--mat-sys-secondary)] text-[var(--mat-sys-on-secondary)]';
      case 'archived_by_moderator':
      default:
        return 'bg-[color-mix(in oklab,var(--mat-sys-outline)_35%,transparent)] text-[var(--mat-sys-on-surface-variant)]';
    }
  }

  public static statusHex(status: Pet['status']) {
    switch (status) {
      case 'missing':
        return '#ba1a1a'; // align closer to M3 error (fallback for non-CSS contexts)
      case 'found':
        return '#4a635f'; // approximate secondary (fallback)
      case 'safe':
        return '#4a635f'; // approximate secondary (fallback)
      case 'archived_by_moderator':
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
