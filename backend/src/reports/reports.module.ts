import { Module } from '@nestjs/common';
import { UsersModule } from '../users';
import { ReportsController } from './controllers/reports.controller';
import { ReportsMapper } from './mappers/reports.mapper';
import { ReportsRepository } from './repositories/reports.repository';
import { ReportsService } from './services/reports.service';

@Module({
  imports: [UsersModule],
  controllers: [ReportsController],
  providers: [ReportsService, ReportsRepository, ReportsMapper],
})
export class ReportsModule {}
