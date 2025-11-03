import { Injectable, NotFoundException } from '@nestjs/common';
import { UserDto } from '@pawdar/shared';
import { User } from '@prisma/generated/edge';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  public async getUserByUid(uid: string): Promise<UserDto | null> {
    const user = await this.userRepository.findByUid(uid);

    if (!user) {
      throw new NotFoundException(`USER_NOT_FOUND`);
    }

    return this.#toDto(user);
  }

  readonly #toDto = (user: User) =>
    ({
      id: user.id,
      uid: user.uid,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      deletedAt: user.deletedAt,
    }) satisfies UserDto;
}
