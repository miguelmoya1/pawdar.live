import { Module } from '@nestjs/common';
import { UsersModule } from '../users';
import { SightingsController } from './controllers/sightings.controller';
import { SightingMapper } from './mappers/sighting.mapper';
import { SightingsRepository } from './repositories/sightings.repository';
import { SightingsService } from './services/sightings.service';

@Module({
  imports: [UsersModule],
  controllers: [SightingsController],
  providers: [SightingsService, SightingsRepository, SightingMapper],
})
export class SightingsModule {}
