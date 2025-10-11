import { Timestamp } from '@angular/fire/firestore';

export abstract class Notification {
  declare public readonly uid: string;
  declare public readonly type: string;
  declare public readonly message: string;
  declare public readonly createdAt: Timestamp;
  declare public readonly petId: string | null;
  declare public readonly isRead: boolean | null;

  protected constructor(n: Notification) {
    this.uid = n.uid;
    this.type = n.type;
    this.message = n.message;
    this.createdAt = n.createdAt;
    this.petId = n.petId;
    this.isRead = n.isRead ?? false;
  }
}

export class NotificationEntity extends Notification {
  public static from(n: Notification) {
    return new NotificationEntity(n);
  }

  public get createdAtLabel(): string {
    try {
      // Format using browser locale, similar to other entities convenience fields
      return this.createdAt?.toDate?.()?.toLocaleString?.() ?? '';
    } catch {
      return '';
    }
  }
}
