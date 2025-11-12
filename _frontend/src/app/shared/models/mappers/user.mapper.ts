import { UserDto } from '@pawdar/shared';
import { UserEntity } from '../entities/user.entity';

const isUserDto = (obj: unknown): obj is UserDto => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'uid' in obj &&
    'email' in obj &&
    'fcmTokens' in obj &&
    'name' in obj &&
    'role' in obj &&
    'createdAt' in obj &&
    'updatedAt' in obj &&
    'deletedAt' in obj
  );
};

export const mapUserToEntity = (user: unknown): UserEntity => {
  if (!isUserDto(user)) {
    throw new TypeError('INVALID_USER_DTO');
  }

  return UserEntity.from(user);
};
