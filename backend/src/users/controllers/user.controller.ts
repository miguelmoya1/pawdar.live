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
import { ZodValidationPipe } from '../../core/pipes/zod.pipe';
import { User } from '../decorators/db-user.decorator';
import { AuthGuard } from '../guards/auth-guard.guard';
import { UserService } from '../services/user.service';

@Controller('users')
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
