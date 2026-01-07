import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { type UserDto } from '@pawdar/shared';
import { User } from '../decorators/db-user.decorator';
import { UpdateUserDtoImpl } from '../dtos';
import { AuthGuard } from '../guards/auth-guard.guard';
import { OptionalAuthGuard } from '../guards/optional-auth-guard.guard';
import { UserService } from '../services/user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  @UseGuards(OptionalAuthGuard)
  public getProfile(@User() user: UserDto) {
    return user;
  }

  @Patch(':userId')
  @UseGuards(AuthGuard)
  public async updateUser(
    @Param('userId') userId: string,
    @Body() dto: UpdateUserDtoImpl,
    @User() user: UserDto,
  ) {
    return await this.userService.updateUser(userId, dto, user);
  }
}
