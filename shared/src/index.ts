// Constants
export { UserRole, UserRoleSchema } from "./constants/user.constants";
export type { UserRole as UserRoleType } from "./constants/user.constants";

export {
  PetSex,
  PetSexSchema,
  PetSize,
  PetSizeSchema,
  PetStatus,
  PetStatusSchema,
  PetType,
  PetTypeSchema,
} from "./constants/pet.constants";
export type {
  PetSex as PetSexType,
  PetSize as PetSizeType,
  PetStatus as PetStatusType,
  PetType as PetTypeType,
} from "./constants/pet.constants";

export { ReportReason, ReportReasonSchema } from "./constants/report.constants";
export type { ReportReason as ReportReasonType } from "./constants/report.constants";

// DTOs - User
export {
  CreateUserDtoSchema,
  UpdateUserDtoSchema,
  UserDtoSchema,
} from "./dtos/user.dto";
export type { CreateUserDto, UpdateUserDto, UserDto } from "./dtos/user.dto";

// DTOs - Pet
export {
  CreatePetDtoSchema,
  GeoPointSchema,
  PetDtoSchema,
  UpdatePetDtoSchema,
} from "./dtos/pet.dto";
export type {
  CreatePetDto,
  GeoPoint,
  PetDto,
  UpdatePetDto,
} from "./dtos/pet.dto";

// DTOs - Report
export { CreateReportDtoSchema, ReportDtoSchema } from "./dtos/report.dto";
export type { CreateReportDto, ReportDto } from "./dtos/report.dto";

// DTOs - Sighting
export {
  CreateSightingDtoSchema,
  SightingDtoSchema,
} from "./dtos/sighting.dto";
export type { CreateSightingDto, SightingDto } from "./dtos/sighting.dto";

// DTOs - Notification
export { NotificationDtoSchema } from "./dtos/notification.dto";
export type { NotificationDto } from "./dtos/notification.dto";
