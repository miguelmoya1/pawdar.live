import { AdminGuard } from '@/core';
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import type {
  PaginationQuery,
  UpdateReportResolutionDto,
} from '@pawdar/shared';
import { AuthGuard } from '../../users';
import { AdminService } from '../services/admin.service';

@Controller('admin')
@UseGuards(AuthGuard, AdminGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  async getStats() {
    return await this.adminService.getStats();
  }

  @Get('reports')
  async getReports(@Query() query: PaginationQuery) {
    return await this.adminService.getReports(query);
  }

  @Get('reports/:id')
  async getReportById(@Param('id') id: string) {
    return await this.adminService.getReportById(id);
  }

  @Patch('reports/:id/resolve')
  async resolveReport(
    @Param('id') id: string,
    @Body() dto: UpdateReportResolutionDto,
  ) {
    return await this.adminService.resolveReport(id, dto);
  }

  @Get('users')
  async getUsers(@Query() query: PaginationQuery) {
    return await this.adminService.getUsers(query);
  }

  @Get('pets')
  async getPets(@Query() query: PaginationQuery) {
    return await this.adminService.getPets(query);
  }
}
