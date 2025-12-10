import { Module } from '@nestjs/common';
import { NotificationsModule } from '../notifications/notifications.module';
import { UsersModule } from '../users';
import { SightingsController } from './controllers/sightings.controller';
import { SightingMapper } from './mappers/sighting.mapper';
import { SightingsRepository } from './repositories/sightings.repository';
import { SightingsService } from './services/sightings.service';

@Module({
  imports: [UsersModule, NotificationsModule],
  controllers: [SightingsController],
  providers: [SightingsService, SightingsRepository, SightingMapper],
  exports: [SightingsService],
})
export class SightingsModule {}
