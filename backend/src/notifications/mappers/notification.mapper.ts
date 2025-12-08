import { Notification } from '@/core';
import { Injectable } from '@nestjs/common';
import { NotificationDto } from '@pawdar/shared';

@Injectable()
export class NotificationMapper {
  toDto(notification: Notification): NotificationDto {
    return {
      id: notification.id,
      type: notification.type,
      message: notification.message,
      createdAt: notification.createdAt,
      petId: notification.petId,
      isRead: notification.isRead,
    };
  }
}
