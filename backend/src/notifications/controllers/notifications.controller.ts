import { Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import type { UserDto } from '@pawdar/shared';
import { AuthGuard, User } from '../../users';
import { NotificationsService } from '../services/notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  @Get()
  @UseGuards(AuthGuard)
  @UseGuards(AuthGuard)
  findAll(@User() user: UserDto) {
    return this.service.findAll(user.id);
  }

  @Patch('read-all')
  @UseGuards(AuthGuard)
  async markAllRead(@User() user: UserDto) {
    await this.service.markAllAsRead(user.id);
    return { success: true };
  }

  @Patch(':id/read')
  @UseGuards(AuthGuard)
  async markRead(@Param('id') id: string, @User() user: UserDto) {
    await this.service.markAsRead(id, user.id);
    return { success: true };
  }
}
