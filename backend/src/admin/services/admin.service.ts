import { Injectable, NotFoundException } from '@nestjs/common';
import {
  AdminStatsDto,
  PaginatedResponse,
  PaginationQuery,
  ReportWithDetailsDto,
  UpdateReportResolutionDto,
} from '@pawdar/shared';
import { AdminRepository } from '../repositories/admin.repository';

@Injectable()
export class AdminService {
  constructor(private readonly _adminRepository: AdminRepository) {}

  async getStats(): Promise<AdminStatsDto> {
    return await this._adminRepository.getStats();
  }

  async getReports(
    query: PaginationQuery,
  ): Promise<PaginatedResponse<ReportWithDetailsDto>> {
    return await this._adminRepository.findReports(query);
  }

  async getReportById(id: string): Promise<ReportWithDetailsDto> {
    const report = await this._adminRepository.findReportById(id);
    if (!report) {
      throw new NotFoundException('REPORT_NOT_FOUND');
    }
    return report;
  }

  async resolveReport(id: string, dto: UpdateReportResolutionDto) {
    const report = await this._adminRepository.findReportById(id);
    if (!report) {
      throw new NotFoundException('REPORT_NOT_FOUND');
    }

    await this._adminRepository.updateReportResolution(
      id,
      dto.resolutionStatus,
      dto.resolutionNote,
    );

    return await this._adminRepository.findReportById(id);
  }

  async getUsers(query: PaginationQuery) {
    return await this._adminRepository.findUsers(query);
  }

  async getPets(query: PaginationQuery) {
    return await this._adminRepository.findPets(query);
  }
}
