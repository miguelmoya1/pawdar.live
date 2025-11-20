import { Module } from '@nestjs/common';
import { UserController } from './controllers/user.controller';
import { AuthGuard } from './guards/auth-guard.guard';
import { OptionalAuthGuard } from './guards/optional-auth-guard.guard';
import { UserMapper } from './mappers/user.mapper';
import { UserRepository } from './repositories/user.repository';
import { UserService } from './services/user.service';

@Module({
  controllers: [UserController],
  providers: [
    UserRepository,
    UserService,
    UserMapper,
    AuthGuard,
    OptionalAuthGuard,
  ],
  exports: [AuthGuard, OptionalAuthGuard, UserService],
})
export class UsersModule {}
