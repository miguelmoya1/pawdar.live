import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import type { CreateSightingDto, UserDto } from '@pawdar/shared';
import { User } from '../../users/decorators/db-user.decorator';
import { AuthGuard } from '../../users/guards/auth-guard.guard';
import { SightingsService } from '../services/sightings.service';

@Controller('sightings')
export class SightingsController {
  constructor(private readonly sightingsService: SightingsService) {}

  @Post()
  @UseGuards(AuthGuard)
  async create(
    @User() user: UserDto,
    @Body() createSightingDto: CreateSightingDto,
  ) {
    return await this.sightingsService.create(createSightingDto, user);
  }
}
