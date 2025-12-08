import { NewNotification } from '@/core';
import { Injectable } from '@nestjs/common';
import { NotificationsGateway } from '../gateways/notifications.gateway';
import { NotificationMapper } from '../mappers/notification.mapper';
import { NotificationsRepository } from '../repositories/notifications.repository';

@Injectable()
export class NotificationsService {
  constructor(
    private readonly repository: NotificationsRepository,
    private readonly gateway: NotificationsGateway,
    private readonly mapper: NotificationMapper,
  ) {}

  async create(data: NewNotification) {
    const notification = await this.repository.create(data);
    const dto = this.mapper.toDto(notification);
    this.gateway.notifyUser(data.uid, dto);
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
