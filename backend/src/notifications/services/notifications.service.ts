import { NewNotification } from '@/core';
import { Injectable, Logger } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { UserService } from '../../users/services/user.service';
import { NotificationsGateway } from '../gateways/notifications.gateway';
import { NotificationMapper } from '../mappers/notification.mapper';
import { NotificationsRepository } from '../repositories/notifications.repository';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly repository: NotificationsRepository,
    private readonly gateway: NotificationsGateway,
    private readonly mapper: NotificationMapper,
    private readonly userService: UserService,
  ) {}

  async create(data: NewNotification) {
    const notification = await this.repository.create(data);
    const dto = this.mapper.toDto(notification);

    // Always try to notify via socket if connected
    this.gateway.notifyUser(data.uid, dto);

    // If not connected via socket, try to send push notification
    if (!this.gateway.isUserConnected(data.uid)) {
      try {
        const user = await this.userService.findById(data.uid);
        if (user?.fcmTokens?.length) {
          const title = 'Pawdar Notification'; // Custom title based on type could be better
          const body = dto.message;

          await admin.messaging().sendEachForMulticast({
            tokens: user.fcmTokens,
            notification: {
              title,
              body,
            },
            data: {
              url: '/predictions', // Customize deep link based on type
              id: dto.id,
              type: dto.type,
            },
          });
        }
      } catch (error) {
        this.logger.error(
          `Failed to send push notification to user ${data.uid}`,
          error,
        );
      }
    }

    return dto;
  }

  async findAll(userId: string) {
    const notifications = await this.repository.findAllByUserId(userId);
    return notifications.map((n) => this.mapper.toDto(n));
  }

  async markAsRead(id: string, userId: string) {
    await this.repository.markAsRead(id, userId);
  }

  async markAllAsRead(userId: string) {
    await this.repository.markAllAsRead(userId);
  }
}
