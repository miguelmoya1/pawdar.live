import { Timestamp } from '@angular/fire/firestore';
import type { WithFieldValue } from 'firebase/firestore';
import type { UserRole } from '@pawdar/shared';

export type UserDocument = {
  readonly name: string;
  readonly email: string;
  readonly role: UserRole;
  readonly createdAt: Timestamp;
  readonly lastLogin: Timestamp | null;
};

export type CreateUserDto = WithFieldValue<UserDocument>;
