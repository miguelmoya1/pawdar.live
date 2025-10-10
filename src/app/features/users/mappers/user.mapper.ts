import { Timestamp } from '@angular/fire/firestore';
import { User, UserEntity } from '../entities/user.entity';

const parseDate = (value: unknown): Timestamp => {
  if (value instanceof Timestamp) return value;
  if (value instanceof Date) return Timestamp.fromDate(value);
  if (typeof value === 'string') {
    try {
      return Timestamp.fromDate(new Date(value));
    } catch {
      return Timestamp.now();
    }
  }
  if (
    value &&
    typeof value === 'object' &&
    'toDate' in value &&
    typeof value.toDate === 'function'
  ) {
    return value as Timestamp;
  }
  return Timestamp.now();
};

const resolveUsername = (data: any) => {
  if (typeof data.username === 'string' && data.username.trim().length > 0) {
    return data.username;
  }
  if (typeof data.name === 'string' && data.name.trim().length > 0) {
    return data.name;
  }
  return 'User';
};

type UserMappingOverrides = {
  readonly photoURL?: string | null;
};

/**
 * Maps user data from Data Connect or Firestore to UserEntity.
 */
export const mapUserToEntity = (data: any, uid: string, overrides?: UserMappingOverrides) => {
  if (!data || typeof data !== 'object') {
    console.error('Invalid data structure for User:', data);
    throw new TypeError('Invalid data structure received. Cannot map to User entity.');
  }

  const photoURL = overrides?.photoURL ?? data.photoURL ?? undefined;
  const role = data.role ?? 'user';

  return UserEntity.from({
    uid: uid,
    email: data.email,
    username: resolveUsername(data),
    photoURL,
    role,
    createdAt: parseDate(data.createdAt),
    lastLogin: parseDate(data.lastLogin ?? data.createdAt),
  } satisfies User);
};
