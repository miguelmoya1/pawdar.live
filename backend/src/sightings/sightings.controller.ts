import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import type { CreateSightingDto, SightingDto } from '@pawdar/shared';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { User } from '../users/decorators/db-user.decorator';
import { AuthGuard } from '../users/guards/auth-guard.guard';
import { SightingsService } from './sightings.service';

@Controller('sightings')
export class SightingsController {
  constructor(private readonly sightingsService: SightingsService) {}

  @Post()
  @UseGuards(AuthGuard)
  async create(
    @User() user: DecodedIdToken,
    @Body() createSightingDto: CreateSightingDto,
  ): Promise<SightingDto> {
    return await this.sightingsService.create(user.uid, createSightingDto);
  }
}
