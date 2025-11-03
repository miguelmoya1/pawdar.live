import { PrismaRepository } from '@/core';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepository {
  constructor(private _prisma: PrismaRepository) {}

  public async findByUid(uid: string) {
    try {
      const userDb = await this._prisma.user.findUnique({
        where: { uid },
      });

      if (!userDb) {
        return null;
      }

      return userDb;
    } catch {
      return null;
    }
  }
}
