import { ZodValidationPipe } from '@/core';
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import {
  type UpdateUserDto,
  UpdateUserDtoSchema,
  type UserDto,
} from '@pawdar/shared';
import { User } from '../decorators/db-user.decorator';
import { AuthGuard } from '../guards/auth-guard.guard';
import { UserService } from '../services/user.service';

@Controller('user')
@UseGuards(AuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  public getProfile(@User() user: UserDto) {
    return user;
  }

  @Patch(':userId')
  @UsePipes(new ZodValidationPipe(UpdateUserDtoSchema))
  public async updateUser(
    @Param('userId') userId: string,
    @Body() dto: UpdateUserDto,
    @User() user: UserDto,
  ) {
    return await this.userService.updateUser(userId, dto, user);
  }
}
