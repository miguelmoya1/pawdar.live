import { DatabaseRepository, users } from '@/core';
import { Injectable } from '@nestjs/common';
import type { UpdateUserDto } from '@pawdar/shared';
import { and, eq, gt, isNull, or } from 'drizzle-orm';
import { DecodedIdToken } from 'firebase-admin/auth';

@Injectable()
export class UserRepository {
  constructor(private _db: DatabaseRepository) {}

  public async findById(id: string) {
    return await this._db.db.query.users.findFirst({
      where: and(
        eq(users.id, id),
        or(isNull(users.deletedAt), gt(users.deletedAt, new Date())),
      ),
    });
  }

  public async findByUid(uid: string) {
    return await this._db.db.query.users.findFirst({
      where: and(
        eq(users.uid, uid),
        or(isNull(users.deletedAt), gt(users.deletedAt, new Date())),
      ),
    });
  }

  public async ensureExists(user: DecodedIdToken) {
    return await this._db.db
      .insert(users)
      .values({
        uid: user.uid,
        email: user.email || '',
        name: user.email?.split('@')[0] || 'Unnamed',
        image: user.picture,
        role: 'USER',
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          image: user.picture,
          updatedAt: new Date(),
        },
      })
      .returning()
      .then((res) => res[0]);
  }

  public async update(id: string, data: Partial<UpdateUserDto>) {
    return await this._db.db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(
        and(
          eq(users.id, id),
          or(isNull(users.deletedAt), gt(users.deletedAt, new Date())),
        ),
      )
      .returning()
      .then((res) => res[0]);
  }

  public async delete(id: string) {
    return await this._db.db
      .update(users)
      .set({ deletedAt: new Date() })
      .where(eq(users.id, id))
      .returning()
      .then((res) => res[0]);
  }

  public async restore(id: string) {
    return await this._db.db
      .update(users)
      .set({ deletedAt: null })
      .where(eq(users.id, id))
      .returning()
      .then((res) => res[0]);
  }

  public async hardDelete(id: string) {
    return await this._db.db
      .delete(users)
      .where(eq(users.id, id))
      .returning()
      .then((res) => res[0]);
  }
}
