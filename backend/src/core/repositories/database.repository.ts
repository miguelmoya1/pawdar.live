import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DRIZZLE } from '../database/database.module';
import * as schema from '../database/schema';

@Injectable()
export class DatabaseRepository {
  constructor(
    @Inject(DRIZZLE) public readonly db: NodePgDatabase<typeof schema>,
  ) {}
}
