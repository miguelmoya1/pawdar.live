import { Module } from '@nestjs/common';
import { SightingsController } from './controllers/sightings.controller';
import { SightingsService } from './services/sightings.service';

import { PetsModule } from '../pets';
import { UsersModule } from '../users';
import { SightingMapper } from './mappers/sighting.mapper';
import { SightingsRepository } from './repositories/sightings.repository';

@Module({
  imports: [UsersModule, PetsModule],
  controllers: [SightingsController],
  providers: [SightingsService, SightingsRepository, SightingMapper],
})
export class SightingsModule {}
