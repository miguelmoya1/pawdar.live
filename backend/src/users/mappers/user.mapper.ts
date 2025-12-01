import { Injectable } from '@nestjs/common';
import type { UserDto } from '@pawdar/shared';
import { User } from '../../core/database/schema';

@Injectable()
export class UserMapper {
  public toDto(user: User) {
    return {
      id: user.id,
      uid: user.uid,
      email: user.email,
      fcmTokens: user.fcmTokens,
      name: user.name,
      image: user.image,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.deletedAt,
    } satisfies UserDto;
  }
}
