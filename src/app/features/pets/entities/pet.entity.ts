import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { PetSex, PetSize, PetStatus, PetType } from '../../../constants/pet_type';

export type PetOwner = {
  id: string;
  username: string;
};

export abstract class Pet {
  declare public readonly uid: string;
  declare public readonly owner: PetOwner;

  declare public readonly name: string;
  declare public readonly imagesUrl: string[];
  declare public readonly description: string;
  declare public readonly aiDescription: string | null;
  declare public readonly status: PetStatus;
  declare public readonly isUnderReview: boolean;
  declare public readonly reportCount: number;

  declare public readonly type: PetType;
  declare public readonly birthDate: Timestamp | null;
  declare public readonly breed: string | null;
  declare public readonly sex: PetSex;
  declare public readonly color: string | null;
  declare public readonly size: PetSize;

  declare public readonly latitude: number | null;
  declare public readonly longitude: number | null;
  declare public readonly lastLocationUpdate: Timestamp | null;
  declare public readonly missingSince: Timestamp | null;
  declare public readonly deletedAt: Timestamp | null;

  declare public readonly createdAt: Timestamp;

  protected constructor(pet: Pet) {
    this.uid = pet.uid;
    this.owner = pet.owner;

    this.name = pet.name;
    this.type = pet.type;
    this.imagesUrl = pet.imagesUrl;
    this.description = pet.description;
    this.aiDescription = pet.aiDescription ?? null;
    this.status = pet.status;
    this.isUnderReview = pet.isUnderReview ?? false;
    this.reportCount = pet.reportCount ?? 0;

    this.birthDate = pet.birthDate ?? null;
    this.breed = pet.breed ?? null;
    this.sex = pet.sex;
    this.color = pet.color ?? null;
    this.size = pet.size;

    this.latitude = pet.latitude ?? null;
    this.longitude = pet.longitude ?? null;
    this.lastLocationUpdate = pet.lastLocationUpdate ?? null;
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
    return !!this.isUnderReview;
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
