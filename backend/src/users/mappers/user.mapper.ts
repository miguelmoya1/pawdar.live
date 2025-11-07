import { Injectable } from '@nestjs/common';
import { UserDto } from '@pawdar/shared';
import { User } from '@prisma/generated/edge';

@Injectable()
export class UserMapper {
  public toDto(user: User) {
    return {
      id: user.id,
      uid: user.uid,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.deletedAt,
    } satisfies UserDto;
  }
}
