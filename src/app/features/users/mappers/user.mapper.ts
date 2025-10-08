import { Timestamp } from '@angular/fire/firestore';
import type { UserDocument } from '../dto/user-document.dto';
import { User, UserEntity } from '../entities/user.entity';

type FirestoreUser = UserDocument & {
  readonly username?: string;
  readonly photoURL?: string | null;
};

const isFirestoreUser = (obj: unknown): obj is FirestoreUser => {
  if (typeof obj !== 'object' || obj === null) {
    return false;
  }

  const dto = obj as Record<string, unknown>;

  const hasName = typeof dto['name'] === 'string' || typeof dto['username'] === 'string';
  const hasEmail = typeof dto['email'] === 'string';
  const role = dto['role'];
  const createdAt = dto['createdAt'];

  return (
    hasName && hasEmail && (role === 'user' || role === 'admin') && createdAt instanceof Timestamp
  );
};

const resolveUsername = (user: FirestoreUser) => {
  if (typeof user.username === 'string' && user.username.trim().length > 0) {
    return user.username;
  }

  return user.name;
};

type UserMappingOverrides = {
  readonly photoURL?: string | null;
};

export const mapUserToEntity = (data: unknown, uid: string, overrides?: UserMappingOverrides) => {
  if (!isFirestoreUser(data)) {
    console.error('Invalid data structure for User:', data);
    throw new TypeError('Invalid data structure received. Cannot map to User entity.');
  }

  const photoURL = overrides?.photoURL ?? data.photoURL ?? undefined;

  return UserEntity.from({
    uid: uid,
    email: data.email,
    username: resolveUsername(data),
    photoURL,
    role: data.role,
    createdAt: data.createdAt,
    lastLogin: data.lastLogin ?? data.createdAt,
  } satisfies User);
};
