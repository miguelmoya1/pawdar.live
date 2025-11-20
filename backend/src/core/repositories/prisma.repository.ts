import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/generated/default';

@Injectable()
export class PrismaRepository extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }
}
