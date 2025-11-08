import { PrismaRepository } from '@/core';
import { Injectable } from '@nestjs/common';
import { UpdateUserDto, UserRole } from '@pawdar/shared';
import { DecodedIdToken } from 'firebase-admin/auth';

@Injectable()
export class UserRepository {
  constructor(private _prisma: PrismaRepository) {}

  public async findById(id: string) {
    return await this._prisma.user.findUnique({
      where: {
        id,
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
    });
  }

  public async findByUid(uid: string) {
    return await this._prisma.user.findUnique({
      where: {
        uid,
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
    });
  }

  public async ensureExists(user: DecodedIdToken) {
    return await this._prisma.user.upsert({
      where: { uid: user.uid },
      create: {
        email: user.email || '',
        name: user.email?.split('@')[0] || 'Unnamed',
        uid: user.uid,
        role: UserRole.USER,
      },
      update: {},
    });
  }

  public async update(id: string, data: Partial<UpdateUserDto>) {
    return await this._prisma.user.update({
      where: {
        id,
        OR: [{ deletedAt: null }, { deletedAt: { gt: new Date() } }],
      },
      data,
    });
  }

  public async delete(id: string) {
    return await this._prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  public async restore(id: string) {
    return await this._prisma.user.update({
      where: { id },
      data: { deletedAt: null },
    });
  }

  public async hardDelete(id: string) {
    return await this._prisma.user.delete({
      where: { id },
    });
  }
}
