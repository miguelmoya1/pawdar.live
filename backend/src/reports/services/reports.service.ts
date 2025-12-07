import {
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateReportDto, UserDto } from '@pawdar/shared';
import { ReportsMapper } from '../mappers/reports.mapper';
import { ReportsRepository } from '../repositories/reports.repository';

@Injectable()
export class ReportsService {
  constructor(
    private _reportsRepository: ReportsRepository,
    private _reportsMapper: ReportsMapper,
  ) {}

  public async create(createReportDto: CreateReportDto, user: UserDto) {
    const ownerId = await this._reportsRepository.getPetOwnerId(
      createReportDto.petId!,
    );

    if (ownerId === user.id) {
      throw new ForbiddenException('CANNOT_REPORT_OWN_PET');
    }

    try {
      const report = await this._reportsRepository.create({
        ...createReportDto,
        reporterId: user.id,
      });

      return this._reportsMapper.toDto(report);
    } catch {
      throw new InternalServerErrorException('ERROR_CREATING_REPORT');
    }
  }
}
