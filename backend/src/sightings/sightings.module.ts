import { Module } from '@nestjs/common';
import { SightingsController } from './sightings.controller';
import { SightingsService } from './sightings.service';

import { UsersModule } from '../users';

@Module({
  imports: [UsersModule],
  controllers: [SightingsController],
  providers: [SightingsService],
})
export class SightingsModule {}
