import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import type { UserDto } from '@pawdar/shared';
import { DecodedIdToken } from 'firebase-admin/auth';
import { UserMapper } from '../mappers/user.mapper';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UserService {
  constructor(
    private readonly _userRepository: UserRepository,
    private readonly _userMapper: UserMapper,
  ) {}

  public async ensureExistsAndGet(user: DecodedIdToken) {
    const userDb = await this._userRepository.ensureExists(user);

    if (!userDb) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    return this._userMapper.toDto(userDb);
  }

  public async updateUser(
    userId: string,
    dto: Partial<UserDto>,
    user: UserDto,
  ) {
    const userDb = await this._userRepository.findById(userId);

    if (!userDb) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    if (!user) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    if (user.id !== userId && user.role !== 'ADMIN') {
      throw new UnauthorizedException('UNAUTHORIZED');
    }

    const updatedUser = await this._userRepository.update(userId, dto);

    if (!updatedUser) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    return this._userMapper.toDto(updatedUser);
  }

  public async findById(userId: string) {
    const user = await this._userRepository.findById(userId);
    return user ? this._userMapper.toDto(user) : null;
  }
}
