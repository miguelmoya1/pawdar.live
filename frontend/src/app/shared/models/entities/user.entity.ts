import { UserDto, UserRole } from '@pawdar/shared';

export abstract class User implements UserDto {
  declare public readonly id: string;
  declare public readonly uid: string;
  declare public readonly email: string;
  declare public readonly fcmTokens: string[];
  declare public readonly name: string;
  declare public readonly role: UserRole;
  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
  declare public readonly deletedAt: Date | null;

  protected constructor(user: UserDto) {
    this.id = user.id;
    this.uid = user.uid;
    this.email = user.email;
    this.fcmTokens = user.fcmTokens;
    this.name = user.name;
    this.role = user.role;
    this.createdAt = user.createdAt;
    this.updatedAt = user.updatedAt;
    this.deletedAt = user.deletedAt;
  }
}

export class UserEntity extends User {
  public static from(userDto: UserDto) {
    return new UserEntity(userDto);
  }

  public isAdmin() {
    return this.role === UserRole.ADMIN;
  }
}
