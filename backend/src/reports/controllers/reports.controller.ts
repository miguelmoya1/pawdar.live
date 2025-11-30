import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import type { CreateReportDto, UserDto } from '@pawdar/shared';
import { AuthGuard, User } from '../../users';
import { ReportsService } from '../services/reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post()
  @UseGuards(AuthGuard)
  public async createReport(
    @Body() createReportDto: CreateReportDto,
    @User() user: UserDto,
  ) {
    return await this.reportsService.create(createReportDto, user);
  }
}
