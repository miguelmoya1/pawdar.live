import { GeoPoint, Timestamp } from '@angular/fire/firestore';

export abstract class Sighting {
  declare public readonly uid: string;

  declare public readonly reporterId: string;
  declare public readonly reporterName: string;
  declare public readonly message: string;
  declare public readonly location: GeoPoint;
  declare public readonly createdAt: Timestamp;

  protected constructor(sighting: Sighting) {
    this.uid = sighting.uid;
    this.reporterId = sighting.reporterId;
    this.reporterName = sighting.reporterName;
    this.message = sighting.message;
    this.location = sighting.location;
    this.createdAt = sighting.createdAt;
  }
}

export class SightingEntity extends Sighting {
  public static from(sighting: Sighting) {
    return new SightingEntity(sighting);
  }
}
