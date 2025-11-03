import { AuthGuard, User } from '@/core';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { type DecodedIdToken } from 'firebase-admin/auth';
import { UserService } from '../services/user.service';

@Controller('user')
@UseGuards(AuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  public async getProfile(@User() user: DecodedIdToken) {
    return await this.userService.getUserByUid(user.uid);
  }
}
