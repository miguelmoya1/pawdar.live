import { DatabaseRepository, NewNotification, notifications } from '@/core';
import { Injectable } from '@nestjs/common';
import { and, desc, eq } from 'drizzle-orm';

@Injectable()
export class NotificationsRepository {
  constructor(private readonly db: DatabaseRepository) {}

  async create(data: NewNotification) {
    const [created] = await this.db.db
      .insert(notifications)
      .values(data)
      .returning();
    return created;
  }

  async findAllByUserId(userId: string) {
    return this.db.db.query.notifications.findMany({
      where: eq(notifications.uid, userId),
      orderBy: [desc(notifications.createdAt)],
    });
  }

  async markAsRead(notificationId: string, userId: string) {
    await this.db.db
      .update(notifications)
      .set({ isRead: true })
      .where(
        and(
          eq(notifications.id, notificationId),
          eq(notifications.uid, userId),
        ),
      );
  }

  async markAllAsRead(userId: string) {
    await this.db.db
      .update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.uid, userId));
  }
}
