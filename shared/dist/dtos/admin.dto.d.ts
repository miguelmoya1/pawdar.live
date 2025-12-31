import type { ReportResolutionStatus } from '../constants/report.constants';
import type { PetDto } from './pet.dto';
import type { ReportDto } from './report.dto';
import type { UserDto } from './user.dto';
export type ReportWithDetailsDto = ReportDto & {
    pet: Pick<PetDto, 'id' | 'name' | 'imagesUrl' | 'status' | 'ownerId'>;
    reporter: Pick<UserDto, 'id' | 'name' | 'email' | 'image'>;
};
export type UpdateReportResolutionDto = {
    resolutionStatus: ReportResolutionStatus;
    resolutionNote?: string;
};
export type AdminStatsDto = {
    totalUsers: number;
    totalPets: number;
    totalReports: number;
    pendingReports: number;
    missingPets: number;
    foundPets: number;
};
//# sourceMappingURL=admin.dto.d.ts.map