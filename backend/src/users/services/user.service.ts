import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UserDto, UserRole } from '@pawdar/shared';
import { User } from '@prisma/generated/edge';
import { DecodedIdToken } from 'firebase-admin/auth';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  public async ensureExistsAndGet(user: DecodedIdToken) {
    const userDb = await this.userRepository.ensureExists(user);

    if (!userDb) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    return this.#toDto(userDb);
  }

  public async updateUser(
    userId: string,
    dto: Partial<UserDto>,
    authUser: DecodedIdToken,
  ) {
    const userDb = await this.userRepository.findById(userId);

    if (!userDb) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    const authUserDb = await this.userRepository.findByUid(authUser.uid);

    if (!authUserDb) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    if (authUserDb.id !== userId || authUserDb.role !== UserRole.ADMIN) {
      throw new UnauthorizedException('UNAUTHORIZED');
    }

    const updatedUser = await this.userRepository.update(userId, dto);

    if (!updatedUser) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    return this.#toDto(updatedUser);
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
