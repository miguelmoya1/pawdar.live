import { AuthGuard, User, ZodValidationPipe } from '@/core';
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { type UpdateUserDto, UpdateUserDtoSchema } from '@pawdar/shared';
import { type DecodedIdToken } from 'firebase-admin/auth';
import { UserService } from '../services/user.service';

@Controller('user')
@UseGuards(AuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  public async getProfile(@User() user: DecodedIdToken) {
    return await this.userService.ensureExistsAndGet(user);
  }

  @Patch(':userId')
  @UsePipes(new ZodValidationPipe(UpdateUserDtoSchema))
  public async updateUser(
    @Param('userId') userId: string,
    @Body() dto: UpdateUserDto,
    @User() user: DecodedIdToken,
  ) {
    return await this.userService.updateUser(userId, dto, user);
  }
}
