import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export enum PetSex {
  MALE = "MALE",
  FEMALE = "FEMALE",
};

export enum PetSize {
  SMALL = "SMALL",
  MEDIUM = "MEDIUM",
  LARGE = "LARGE",
};

export enum PetStatus {
  MISSING = "MISSING",
  FOUND = "FOUND",
  SAFE = "SAFE",
  ARCHIVED_BY_MODERATOR = "ARCHIVED_BY_MODERATOR",
};

export enum PetType {
  DOG = "DOG",
  CAT = "CAT",
  BIRD = "BIRD",
  RODENT = "RODENT",
  OTHER = "OTHER",
};

export enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
};



export interface ArchivePetByModeratorData {
  pet_update?: Pet_Key | null;
}

export interface ArchivePetByModeratorVariables {
  petId: UUIDString;
}

export interface CreateNotificationData {
  notification_insert: Notification_Key;
}

export interface CreateNotificationVariables {
  recipientId: string;
  type: string;
  message: string;
  petId?: UUIDString | null;
}

export interface CreatePetData {
  pet_insert: Pet_Key;
}

export interface CreatePetVariables {
  name: string;
  description: string;
  type: PetType;
  sex: PetSex;
  size: PetSize;
  imagesUrl?: string[] | null;
  birthDate?: DateString | null;
  breed?: string | null;
  color?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}

export interface CreateReportData {
  report_insert: Report_Key;
}

export interface CreateReportVariables {
  petId: UUIDString;
  reason: string;
  message?: string | null;
}

export interface CreateSightingData {
  sighting_insert: Sighting_Key;
}

export interface CreateSightingVariables {
  petId: UUIDString;
  message: string;
  latitude: number;
  longitude: number;
}

export interface DeleteOldNotificationsData {
  notification_deleteMany: number;
}

export interface DeleteOldNotificationsVariables {
  olderThan: TimestampString;
}

export interface DeletePetData {
  pet_update?: Pet_Key | null;
}

export interface DeletePetVariables {
  petId: UUIDString;
}

export interface DismissReportData {
  report_update?: Report_Key | null;
}

export interface DismissReportVariables {
  reportId: UUIDString;
}

export interface GetAllActivePetsData {
  pets: ({
    id: UUIDString;
    imagesUrl: string[];
  } & Pet_Key)[];
}

export interface GetAllPetsNearbyData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}

export interface GetAllPetsNearbyVariables {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

export interface GetArchivedPetsData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    status: PetStatus;
    reportCount: number;
    isUnderReview: boolean;
    createdAt: TimestampString;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}

export interface GetCurrentUserData {
  user?: {
    id: string;
    email: string;
    username: string;
    role: UserRole;
    fcmTokens: string[];
    createdAt: TimestampString;
  } & User_Key;
}

export interface GetMissingPetsNearbyData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    status: PetStatus;
    latitude?: number | null;
    longitude?: number | null;
    missingSince?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}

export interface GetMissingPetsNearbyVariables {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

export interface GetMyNotificationsData {
  notifications: ({
    id: UUIDString;
    type: string;
    message: string;
    isRead: boolean;
    pet?: {
      id: UUIDString;
      name: string;
      imagesUrl: string[];
    } & Pet_Key;
      createdAt: TimestampString;
  } & Notification_Key)[];
}

export interface GetMyNotificationsVariables {
  recipientId: string;
}

export interface GetMyPetsData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
  } & Pet_Key)[];
}

export interface GetMyPetsVariables {
  ownerId: string;
}

export interface GetOldNotificationsData {
  notifications: ({
    id: UUIDString;
    recipientId: string;
  } & Notification_Key)[];
}

export interface GetOldNotificationsVariables {
  olderThan: TimestampString;
}

export interface GetPendingReportsData {
  reports: ({
    id: UUIDString;
    reason: string;
    message?: string | null;
    pet: {
      id: UUIDString;
      name: string;
      owner: {
        id: string;
      } & User_Key;
    } & Pet_Key;
      reporter: {
        id: string;
        username: string;
      } & User_Key;
        resolutionStatus?: string | null;
        resolutionNote?: string | null;
        resolvedAt?: TimestampString | null;
        createdAt: TimestampString;
  } & Report_Key)[];
}

export interface GetPetByIdData {
  pet?: {
    id: UUIDString;
    name: string;
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    imagesUrl: string[];
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    deletedAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key;
}

export interface GetPetByIdForOwnerData {
  pet?: {
    id: UUIDString;
    name: string;
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    imagesUrl: string[];
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    deletedAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key;
}

export interface GetPetByIdForOwnerVariables {
  petId: UUIDString;
  ownerId: string;
}

export interface GetPetByIdVariables {
  petId: UUIDString;
}

export interface GetPetForBackendData {
  pet?: {
    id: UUIDString;
    name: string;
    description: string;
    type: PetType;
    sex: PetSex;
    color?: string | null;
    size: PetSize;
    breed?: string | null;
    birthDate?: DateString | null;
    imagesUrl: string[];
    status: PetStatus;
    isUnderReview: boolean;
    latitude?: number | null;
    longitude?: number | null;
    ownerId: string;
    reportCount: number;
    createdAt: TimestampString;
    lastLocationUpdate?: TimestampString | null;
    missingSince?: TimestampString | null;
    deletedAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
      fcmTokens: string[];
    } & User_Key;
  } & Pet_Key;
}

export interface GetPetForBackendVariables {
  petId: UUIDString;
}

export interface GetPetReportCountData {
  pet?: {
    id: UUIDString;
    name: string;
    reportCount: number;
    isUnderReview: boolean;
    status: PetStatus;
    lastUnderReviewNotificationAt?: TimestampString | null;
    lastArchivedNotificationAt?: TimestampString | null;
    lastRestoredNotificationAt?: TimestampString | null;
    owner: {
      id: string;
      username: string;
      fcmTokens: string[];
    } & User_Key;
  } & Pet_Key;
}

export interface GetPetReportCountVariables {
  petId: UUIDString;
}

export interface GetPetsUnderReviewData {
  pets: ({
    id: UUIDString;
    name: string;
    imagesUrl: string[];
    description: string;
    type: PetType;
    status: PetStatus;
    reportCount: number;
    isUnderReview: boolean;
    createdAt: TimestampString;
    owner: {
      id: string;
      username: string;
    } & User_Key;
  } & Pet_Key)[];
}

export interface GetPetsWithHighReportCountData {
  pets: ({
    id: UUIDString;
    name: string;
    reportCount: number;
    isUnderReview: boolean;
    owner: {
      id: string;
      username: string;
      fcmTokens: string[];
    } & User_Key;
  } & Pet_Key)[];
}

export interface GetPetsWithHighReportCountVariables {
  threshold: number;
}

export interface GetRecentSightingsData {
  sightings: ({
    id: UUIDString;
    message: string;
    createdAt: TimestampString;
    pet: {
      id: UUIDString;
      name: string;
      owner: {
        id: string;
        username: string;
        fcmTokens: string[];
      } & User_Key;
    } & Pet_Key;
      reporter: {
        id: string;
        username: string;
      } & User_Key;
  } & Sighting_Key)[];
}

export interface GetRecentSightingsVariables {
  since: TimestampString;
}

export interface GetSightingForNotificationData {
  sighting?: {
    id: UUIDString;
    message: string;
    latitude: number;
    longitude: number;
    createdAt: TimestampString;
    pet: {
      id: UUIDString;
      name: string;
      owner: {
        id: string;
        username: string;
        fcmTokens: string[];
      } & User_Key;
    } & Pet_Key;
      reporter: {
        id: string;
        username: string;
      } & User_Key;
  } & Sighting_Key;
}

export interface GetSightingForNotificationVariables {
  sightingId: UUIDString;
}

export interface GetSightingsByPetData {
  sightings: ({
    id: UUIDString;
    message: string;
    latitude: number;
    longitude: number;
    createdAt: TimestampString;
    reporter: {
      id: string;
      username: string;
    } & User_Key;
      pet: {
        id: UUIDString;
        name: string;
        imagesUrl: string[];
      } & Pet_Key;
  } & Sighting_Key)[];
}

export interface GetSightingsByPetVariables {
  petId: UUIDString;
  missingSince?: TimestampString | null;
}

export interface GetUnreadNotificationsCountData {
  notifications: ({
    id: UUIDString;
  } & Notification_Key)[];
}

export interface GetUnreadNotificationsCountVariables {
  recipientId: string;
}

export interface GetUserForBackendData {
  user?: {
    id: string;
    email: string;
    username: string;
    role: UserRole;
    fcmTokens: string[];
    createdAt: TimestampString;
  } & User_Key;
}

export interface GetUserForBackendVariables {
  userId: string;
}

export interface MarkAllNotificationsAsReadData {
  notification_updateMany: number;
}

export interface MarkAllNotificationsAsReadVariables {
  recipientId: string;
}

export interface MarkArchivedNotificationSentData {
  pet_update?: Pet_Key | null;
}

export interface MarkArchivedNotificationSentVariables {
  petId: UUIDString;
}

export interface MarkNotificationAsReadData {
  notification_update?: Notification_Key | null;
}

export interface MarkNotificationAsReadVariables {
  notificationId: UUIDString;
}

export interface MarkPetAsFoundData {
  pet_update?: Pet_Key | null;
}

export interface MarkPetAsFoundVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}

export interface MarkPetAsMissingData {
  pet_update?: Pet_Key | null;
}

export interface MarkPetAsMissingVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}

export interface MarkPetAsSafeData {
  pet_update?: Pet_Key | null;
}

export interface MarkPetAsSafeVariables {
  petId: UUIDString;
}

export interface MarkRestoredNotificationSentData {
  pet_update?: Pet_Key | null;
}

export interface MarkRestoredNotificationSentVariables {
  petId: UUIDString;
}

export interface MarkUnderReviewNotificationSentData {
  pet_update?: Pet_Key | null;
}

export interface MarkUnderReviewNotificationSentVariables {
  petId: UUIDString;
}

export interface Notification_Key {
  id: UUIDString;
  __typename?: 'Notification_Key';
}

export interface Pet_Key {
  id: UUIDString;
  __typename?: 'Pet_Key';
}

export interface Report_Key {
  id: UUIDString;
  __typename?: 'Report_Key';
}

export interface ResolveReportAsRemovedData {
  report_update?: Report_Key | null;
}

export interface ResolveReportAsRemovedVariables {
  reportId: UUIDString;
  note?: string | null;
}

export interface RestorePetData {
  pet_update?: Pet_Key | null;
}

export interface RestorePetVariables {
  petId: UUIDString;
}

export interface Sighting_Key {
  id: UUIDString;
  __typename?: 'Sighting_Key';
}

export interface SoftDeletePetData {
  pet_update?: Pet_Key | null;
}

export interface SoftDeletePetVariables {
  petId: UUIDString;
}

export interface UpdatePetData {
  pet_update?: Pet_Key | null;
}

export interface UpdatePetLocationData {
  pet_update?: Pet_Key | null;
}

export interface UpdatePetLocationVariables {
  petId: UUIDString;
  latitude?: number | null;
  longitude?: number | null;
}

export interface UpdatePetReportCountData {
  pet_update?: Pet_Key | null;
}

export interface UpdatePetReportCountVariables {
  petId: UUIDString;
  reportCount: number;
}

export interface UpdatePetReviewStatusData {
  pet_update?: Pet_Key | null;
}

export interface UpdatePetReviewStatusVariables {
  petId: UUIDString;
  isUnderReview: boolean;
}

export interface UpdatePetVariables {
  petId: UUIDString;
  name?: string | null;
  description?: string | null;
  type?: PetType | null;
  sex?: PetSex | null;
  size?: PetSize | null;
  imagesUrl?: string[] | null;
  birthDate?: DateString | null;
  breed?: string | null;
  color?: string | null;
}

export interface UpdateUserFcmTokensData {
  user_update?: User_Key | null;
}

export interface UpdateUserFcmTokensVariables {
  fcmTokens: string[];
}

export interface UpsertUserData {
  user_upsert: User_Key;
}

export interface UpsertUserVariables {
  email: string;
  username: string;
}

export interface User_Key {
  id: string;
  __typename?: 'User_Key';
}

interface GetCurrentUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCurrentUserData, undefined>;
  operationName: string;
}
export const getCurrentUserRef: GetCurrentUserRef;

export function getCurrentUser(): QueryPromise<GetCurrentUserData, undefined>;
export function getCurrentUser(dc: DataConnect): QueryPromise<GetCurrentUserData, undefined>;

interface GetMyPetsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMyPetsVariables): QueryRef<GetMyPetsData, GetMyPetsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMyPetsVariables): QueryRef<GetMyPetsData, GetMyPetsVariables>;
  operationName: string;
}
export const getMyPetsRef: GetMyPetsRef;

export function getMyPets(vars: GetMyPetsVariables): QueryPromise<GetMyPetsData, GetMyPetsVariables>;
export function getMyPets(dc: DataConnect, vars: GetMyPetsVariables): QueryPromise<GetMyPetsData, GetMyPetsVariables>;

interface GetPetByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetByIdVariables): QueryRef<GetPetByIdData, GetPetByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPetByIdVariables): QueryRef<GetPetByIdData, GetPetByIdVariables>;
  operationName: string;
}
export const getPetByIdRef: GetPetByIdRef;

export function getPetById(vars: GetPetByIdVariables): QueryPromise<GetPetByIdData, GetPetByIdVariables>;
export function getPetById(dc: DataConnect, vars: GetPetByIdVariables): QueryPromise<GetPetByIdData, GetPetByIdVariables>;

interface GetPetByIdForOwnerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetByIdForOwnerVariables): QueryRef<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPetByIdForOwnerVariables): QueryRef<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;
  operationName: string;
}
export const getPetByIdForOwnerRef: GetPetByIdForOwnerRef;

export function getPetByIdForOwner(vars: GetPetByIdForOwnerVariables): QueryPromise<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;
export function getPetByIdForOwner(dc: DataConnect, vars: GetPetByIdForOwnerVariables): QueryPromise<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;

interface GetAllPetsNearbyRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAllPetsNearbyVariables): QueryRef<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAllPetsNearbyVariables): QueryRef<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
  operationName: string;
}
export const getAllPetsNearbyRef: GetAllPetsNearbyRef;

export function getAllPetsNearby(vars: GetAllPetsNearbyVariables): QueryPromise<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;
export function getAllPetsNearby(dc: DataConnect, vars: GetAllPetsNearbyVariables): QueryPromise<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;

interface GetMissingPetsNearbyRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMissingPetsNearbyVariables): QueryRef<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMissingPetsNearbyVariables): QueryRef<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;
  operationName: string;
}
export const getMissingPetsNearbyRef: GetMissingPetsNearbyRef;

export function getMissingPetsNearby(vars: GetMissingPetsNearbyVariables): QueryPromise<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;
export function getMissingPetsNearby(dc: DataConnect, vars: GetMissingPetsNearbyVariables): QueryPromise<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;

interface GetSightingsByPetRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSightingsByPetVariables): QueryRef<GetSightingsByPetData, GetSightingsByPetVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSightingsByPetVariables): QueryRef<GetSightingsByPetData, GetSightingsByPetVariables>;
  operationName: string;
}
export const getSightingsByPetRef: GetSightingsByPetRef;

export function getSightingsByPet(vars: GetSightingsByPetVariables): QueryPromise<GetSightingsByPetData, GetSightingsByPetVariables>;
export function getSightingsByPet(dc: DataConnect, vars: GetSightingsByPetVariables): QueryPromise<GetSightingsByPetData, GetSightingsByPetVariables>;

interface GetMyNotificationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMyNotificationsVariables): QueryRef<GetMyNotificationsData, GetMyNotificationsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMyNotificationsVariables): QueryRef<GetMyNotificationsData, GetMyNotificationsVariables>;
  operationName: string;
}
export const getMyNotificationsRef: GetMyNotificationsRef;

export function getMyNotifications(vars: GetMyNotificationsVariables): QueryPromise<GetMyNotificationsData, GetMyNotificationsVariables>;
export function getMyNotifications(dc: DataConnect, vars: GetMyNotificationsVariables): QueryPromise<GetMyNotificationsData, GetMyNotificationsVariables>;

interface GetUnreadNotificationsCountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUnreadNotificationsCountVariables): QueryRef<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUnreadNotificationsCountVariables): QueryRef<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;
  operationName: string;
}
export const getUnreadNotificationsCountRef: GetUnreadNotificationsCountRef;

export function getUnreadNotificationsCount(vars: GetUnreadNotificationsCountVariables): QueryPromise<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;
export function getUnreadNotificationsCount(dc: DataConnect, vars: GetUnreadNotificationsCountVariables): QueryPromise<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;

interface GetOldNotificationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOldNotificationsVariables): QueryRef<GetOldNotificationsData, GetOldNotificationsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOldNotificationsVariables): QueryRef<GetOldNotificationsData, GetOldNotificationsVariables>;
  operationName: string;
}
export const getOldNotificationsRef: GetOldNotificationsRef;

export function getOldNotifications(vars: GetOldNotificationsVariables): QueryPromise<GetOldNotificationsData, GetOldNotificationsVariables>;
export function getOldNotifications(dc: DataConnect, vars: GetOldNotificationsVariables): QueryPromise<GetOldNotificationsData, GetOldNotificationsVariables>;

interface GetPendingReportsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPendingReportsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetPendingReportsData, undefined>;
  operationName: string;
}
export const getPendingReportsRef: GetPendingReportsRef;

export function getPendingReports(): QueryPromise<GetPendingReportsData, undefined>;
export function getPendingReports(dc: DataConnect): QueryPromise<GetPendingReportsData, undefined>;

interface GetPetsUnderReviewRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPetsUnderReviewData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetPetsUnderReviewData, undefined>;
  operationName: string;
}
export const getPetsUnderReviewRef: GetPetsUnderReviewRef;

export function getPetsUnderReview(): QueryPromise<GetPetsUnderReviewData, undefined>;
export function getPetsUnderReview(dc: DataConnect): QueryPromise<GetPetsUnderReviewData, undefined>;

interface GetArchivedPetsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetArchivedPetsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetArchivedPetsData, undefined>;
  operationName: string;
}
export const getArchivedPetsRef: GetArchivedPetsRef;

export function getArchivedPets(): QueryPromise<GetArchivedPetsData, undefined>;
export function getArchivedPets(dc: DataConnect): QueryPromise<GetArchivedPetsData, undefined>;

interface GetAllActivePetsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetAllActivePetsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetAllActivePetsData, undefined>;
  operationName: string;
}
export const getAllActivePetsRef: GetAllActivePetsRef;

export function getAllActivePets(): QueryPromise<GetAllActivePetsData, undefined>;
export function getAllActivePets(dc: DataConnect): QueryPromise<GetAllActivePetsData, undefined>;

interface GetRecentSightingsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRecentSightingsVariables): QueryRef<GetRecentSightingsData, GetRecentSightingsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetRecentSightingsVariables): QueryRef<GetRecentSightingsData, GetRecentSightingsVariables>;
  operationName: string;
}
export const getRecentSightingsRef: GetRecentSightingsRef;

export function getRecentSightings(vars: GetRecentSightingsVariables): QueryPromise<GetRecentSightingsData, GetRecentSightingsVariables>;
export function getRecentSightings(dc: DataConnect, vars: GetRecentSightingsVariables): QueryPromise<GetRecentSightingsData, GetRecentSightingsVariables>;

interface GetPetsWithHighReportCountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetsWithHighReportCountVariables): QueryRef<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPetsWithHighReportCountVariables): QueryRef<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;
  operationName: string;
}
export const getPetsWithHighReportCountRef: GetPetsWithHighReportCountRef;

export function getPetsWithHighReportCount(vars: GetPetsWithHighReportCountVariables): QueryPromise<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;
export function getPetsWithHighReportCount(dc: DataConnect, vars: GetPetsWithHighReportCountVariables): QueryPromise<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;

interface GetSightingForNotificationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSightingForNotificationVariables): QueryRef<GetSightingForNotificationData, GetSightingForNotificationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSightingForNotificationVariables): QueryRef<GetSightingForNotificationData, GetSightingForNotificationVariables>;
  operationName: string;
}
export const getSightingForNotificationRef: GetSightingForNotificationRef;

export function getSightingForNotification(vars: GetSightingForNotificationVariables): QueryPromise<GetSightingForNotificationData, GetSightingForNotificationVariables>;
export function getSightingForNotification(dc: DataConnect, vars: GetSightingForNotificationVariables): QueryPromise<GetSightingForNotificationData, GetSightingForNotificationVariables>;

interface GetPetReportCountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetReportCountVariables): QueryRef<GetPetReportCountData, GetPetReportCountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPetReportCountVariables): QueryRef<GetPetReportCountData, GetPetReportCountVariables>;
  operationName: string;
}
export const getPetReportCountRef: GetPetReportCountRef;

export function getPetReportCount(vars: GetPetReportCountVariables): QueryPromise<GetPetReportCountData, GetPetReportCountVariables>;
export function getPetReportCount(dc: DataConnect, vars: GetPetReportCountVariables): QueryPromise<GetPetReportCountData, GetPetReportCountVariables>;

interface GetPetForBackendRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPetForBackendVariables): QueryRef<GetPetForBackendData, GetPetForBackendVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPetForBackendVariables): QueryRef<GetPetForBackendData, GetPetForBackendVariables>;
  operationName: string;
}
export const getPetForBackendRef: GetPetForBackendRef;

export function getPetForBackend(vars: GetPetForBackendVariables): QueryPromise<GetPetForBackendData, GetPetForBackendVariables>;
export function getPetForBackend(dc: DataConnect, vars: GetPetForBackendVariables): QueryPromise<GetPetForBackendData, GetPetForBackendVariables>;

interface GetUserForBackendRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserForBackendVariables): QueryRef<GetUserForBackendData, GetUserForBackendVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserForBackendVariables): QueryRef<GetUserForBackendData, GetUserForBackendVariables>;
  operationName: string;
}
export const getUserForBackendRef: GetUserForBackendRef;

export function getUserForBackend(vars: GetUserForBackendVariables): QueryPromise<GetUserForBackendData, GetUserForBackendVariables>;
export function getUserForBackend(dc: DataConnect, vars: GetUserForBackendVariables): QueryPromise<GetUserForBackendData, GetUserForBackendVariables>;

interface UpsertUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpsertUserVariables): MutationRef<UpsertUserData, UpsertUserVariables>;
  operationName: string;
}
export const upsertUserRef: UpsertUserRef;

export function upsertUser(vars: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;
export function upsertUser(dc: DataConnect, vars: UpsertUserVariables): MutationPromise<UpsertUserData, UpsertUserVariables>;

interface UpdateUserFcmTokensRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserFcmTokensVariables): MutationRef<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserFcmTokensVariables): MutationRef<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;
  operationName: string;
}
export const updateUserFcmTokensRef: UpdateUserFcmTokensRef;

export function updateUserFcmTokens(vars: UpdateUserFcmTokensVariables): MutationPromise<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;
export function updateUserFcmTokens(dc: DataConnect, vars: UpdateUserFcmTokensVariables): MutationPromise<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables>;

interface CreatePetRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePetVariables): MutationRef<CreatePetData, CreatePetVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreatePetVariables): MutationRef<CreatePetData, CreatePetVariables>;
  operationName: string;
}
export const createPetRef: CreatePetRef;

export function createPet(vars: CreatePetVariables): MutationPromise<CreatePetData, CreatePetVariables>;
export function createPet(dc: DataConnect, vars: CreatePetVariables): MutationPromise<CreatePetData, CreatePetVariables>;

interface UpdatePetRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetVariables): MutationRef<UpdatePetData, UpdatePetVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdatePetVariables): MutationRef<UpdatePetData, UpdatePetVariables>;
  operationName: string;
}
export const updatePetRef: UpdatePetRef;

export function updatePet(vars: UpdatePetVariables): MutationPromise<UpdatePetData, UpdatePetVariables>;
export function updatePet(dc: DataConnect, vars: UpdatePetVariables): MutationPromise<UpdatePetData, UpdatePetVariables>;

interface UpdatePetLocationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetLocationVariables): MutationRef<UpdatePetLocationData, UpdatePetLocationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdatePetLocationVariables): MutationRef<UpdatePetLocationData, UpdatePetLocationVariables>;
  operationName: string;
}
export const updatePetLocationRef: UpdatePetLocationRef;

export function updatePetLocation(vars: UpdatePetLocationVariables): MutationPromise<UpdatePetLocationData, UpdatePetLocationVariables>;
export function updatePetLocation(dc: DataConnect, vars: UpdatePetLocationVariables): MutationPromise<UpdatePetLocationData, UpdatePetLocationVariables>;

interface MarkPetAsMissingRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkPetAsMissingVariables): MutationRef<MarkPetAsMissingData, MarkPetAsMissingVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkPetAsMissingVariables): MutationRef<MarkPetAsMissingData, MarkPetAsMissingVariables>;
  operationName: string;
}
export const markPetAsMissingRef: MarkPetAsMissingRef;

export function markPetAsMissing(vars: MarkPetAsMissingVariables): MutationPromise<MarkPetAsMissingData, MarkPetAsMissingVariables>;
export function markPetAsMissing(dc: DataConnect, vars: MarkPetAsMissingVariables): MutationPromise<MarkPetAsMissingData, MarkPetAsMissingVariables>;

interface MarkPetAsFoundRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkPetAsFoundVariables): MutationRef<MarkPetAsFoundData, MarkPetAsFoundVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkPetAsFoundVariables): MutationRef<MarkPetAsFoundData, MarkPetAsFoundVariables>;
  operationName: string;
}
export const markPetAsFoundRef: MarkPetAsFoundRef;

export function markPetAsFound(vars: MarkPetAsFoundVariables): MutationPromise<MarkPetAsFoundData, MarkPetAsFoundVariables>;
export function markPetAsFound(dc: DataConnect, vars: MarkPetAsFoundVariables): MutationPromise<MarkPetAsFoundData, MarkPetAsFoundVariables>;

interface MarkPetAsSafeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkPetAsSafeVariables): MutationRef<MarkPetAsSafeData, MarkPetAsSafeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkPetAsSafeVariables): MutationRef<MarkPetAsSafeData, MarkPetAsSafeVariables>;
  operationName: string;
}
export const markPetAsSafeRef: MarkPetAsSafeRef;

export function markPetAsSafe(vars: MarkPetAsSafeVariables): MutationPromise<MarkPetAsSafeData, MarkPetAsSafeVariables>;
export function markPetAsSafe(dc: DataConnect, vars: MarkPetAsSafeVariables): MutationPromise<MarkPetAsSafeData, MarkPetAsSafeVariables>;

interface DeletePetRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeletePetVariables): MutationRef<DeletePetData, DeletePetVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeletePetVariables): MutationRef<DeletePetData, DeletePetVariables>;
  operationName: string;
}
export const deletePetRef: DeletePetRef;

export function deletePet(vars: DeletePetVariables): MutationPromise<DeletePetData, DeletePetVariables>;
export function deletePet(dc: DataConnect, vars: DeletePetVariables): MutationPromise<DeletePetData, DeletePetVariables>;

interface CreateSightingRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSightingVariables): MutationRef<CreateSightingData, CreateSightingVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateSightingVariables): MutationRef<CreateSightingData, CreateSightingVariables>;
  operationName: string;
}
export const createSightingRef: CreateSightingRef;

export function createSighting(vars: CreateSightingVariables): MutationPromise<CreateSightingData, CreateSightingVariables>;
export function createSighting(dc: DataConnect, vars: CreateSightingVariables): MutationPromise<CreateSightingData, CreateSightingVariables>;

interface CreateReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateReportVariables): MutationRef<CreateReportData, CreateReportVariables>;
  operationName: string;
}
export const createReportRef: CreateReportRef;

export function createReport(vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;
export function createReport(dc: DataConnect, vars: CreateReportVariables): MutationPromise<CreateReportData, CreateReportVariables>;

interface MarkNotificationAsReadRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkNotificationAsReadVariables): MutationRef<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkNotificationAsReadVariables): MutationRef<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;
  operationName: string;
}
export const markNotificationAsReadRef: MarkNotificationAsReadRef;

export function markNotificationAsRead(vars: MarkNotificationAsReadVariables): MutationPromise<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;
export function markNotificationAsRead(dc: DataConnect, vars: MarkNotificationAsReadVariables): MutationPromise<MarkNotificationAsReadData, MarkNotificationAsReadVariables>;

interface MarkAllNotificationsAsReadRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkAllNotificationsAsReadVariables): MutationRef<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkAllNotificationsAsReadVariables): MutationRef<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;
  operationName: string;
}
export const markAllNotificationsAsReadRef: MarkAllNotificationsAsReadRef;

export function markAllNotificationsAsRead(vars: MarkAllNotificationsAsReadVariables): MutationPromise<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;
export function markAllNotificationsAsRead(dc: DataConnect, vars: MarkAllNotificationsAsReadVariables): MutationPromise<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables>;

interface CreateNotificationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
  operationName: string;
}
export const createNotificationRef: CreateNotificationRef;

export function createNotification(vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;
export function createNotification(dc: DataConnect, vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface UpdatePetReviewStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetReviewStatusVariables): MutationRef<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdatePetReviewStatusVariables): MutationRef<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;
  operationName: string;
}
export const updatePetReviewStatusRef: UpdatePetReviewStatusRef;

export function updatePetReviewStatus(vars: UpdatePetReviewStatusVariables): MutationPromise<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;
export function updatePetReviewStatus(dc: DataConnect, vars: UpdatePetReviewStatusVariables): MutationPromise<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>;

interface UpdatePetReportCountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePetReportCountVariables): MutationRef<UpdatePetReportCountData, UpdatePetReportCountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdatePetReportCountVariables): MutationRef<UpdatePetReportCountData, UpdatePetReportCountVariables>;
  operationName: string;
}
export const updatePetReportCountRef: UpdatePetReportCountRef;

export function updatePetReportCount(vars: UpdatePetReportCountVariables): MutationPromise<UpdatePetReportCountData, UpdatePetReportCountVariables>;
export function updatePetReportCount(dc: DataConnect, vars: UpdatePetReportCountVariables): MutationPromise<UpdatePetReportCountData, UpdatePetReportCountVariables>;

interface ArchivePetByModeratorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ArchivePetByModeratorVariables): MutationRef<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ArchivePetByModeratorVariables): MutationRef<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;
  operationName: string;
}
export const archivePetByModeratorRef: ArchivePetByModeratorRef;

export function archivePetByModerator(vars: ArchivePetByModeratorVariables): MutationPromise<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;
export function archivePetByModerator(dc: DataConnect, vars: ArchivePetByModeratorVariables): MutationPromise<ArchivePetByModeratorData, ArchivePetByModeratorVariables>;

interface MarkUnderReviewNotificationSentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkUnderReviewNotificationSentVariables): MutationRef<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkUnderReviewNotificationSentVariables): MutationRef<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;
  operationName: string;
}
export const markUnderReviewNotificationSentRef: MarkUnderReviewNotificationSentRef;

export function markUnderReviewNotificationSent(vars: MarkUnderReviewNotificationSentVariables): MutationPromise<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;
export function markUnderReviewNotificationSent(dc: DataConnect, vars: MarkUnderReviewNotificationSentVariables): MutationPromise<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables>;

interface MarkArchivedNotificationSentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkArchivedNotificationSentVariables): MutationRef<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkArchivedNotificationSentVariables): MutationRef<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;
  operationName: string;
}
export const markArchivedNotificationSentRef: MarkArchivedNotificationSentRef;

export function markArchivedNotificationSent(vars: MarkArchivedNotificationSentVariables): MutationPromise<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;
export function markArchivedNotificationSent(dc: DataConnect, vars: MarkArchivedNotificationSentVariables): MutationPromise<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables>;

interface MarkRestoredNotificationSentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkRestoredNotificationSentVariables): MutationRef<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkRestoredNotificationSentVariables): MutationRef<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;
  operationName: string;
}
export const markRestoredNotificationSentRef: MarkRestoredNotificationSentRef;

export function markRestoredNotificationSent(vars: MarkRestoredNotificationSentVariables): MutationPromise<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;
export function markRestoredNotificationSent(dc: DataConnect, vars: MarkRestoredNotificationSentVariables): MutationPromise<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables>;

interface DeleteOldNotificationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOldNotificationsVariables): MutationRef<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteOldNotificationsVariables): MutationRef<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;
  operationName: string;
}
export const deleteOldNotificationsRef: DeleteOldNotificationsRef;

export function deleteOldNotifications(vars: DeleteOldNotificationsVariables): MutationPromise<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;
export function deleteOldNotifications(dc: DataConnect, vars: DeleteOldNotificationsVariables): MutationPromise<DeleteOldNotificationsData, DeleteOldNotificationsVariables>;

interface SoftDeletePetRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SoftDeletePetVariables): MutationRef<SoftDeletePetData, SoftDeletePetVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SoftDeletePetVariables): MutationRef<SoftDeletePetData, SoftDeletePetVariables>;
  operationName: string;
}
export const softDeletePetRef: SoftDeletePetRef;

export function softDeletePet(vars: SoftDeletePetVariables): MutationPromise<SoftDeletePetData, SoftDeletePetVariables>;
export function softDeletePet(dc: DataConnect, vars: SoftDeletePetVariables): MutationPromise<SoftDeletePetData, SoftDeletePetVariables>;

interface ResolveReportAsRemovedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ResolveReportAsRemovedVariables): MutationRef<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ResolveReportAsRemovedVariables): MutationRef<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;
  operationName: string;
}
export const resolveReportAsRemovedRef: ResolveReportAsRemovedRef;

export function resolveReportAsRemoved(vars: ResolveReportAsRemovedVariables): MutationPromise<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;
export function resolveReportAsRemoved(dc: DataConnect, vars: ResolveReportAsRemovedVariables): MutationPromise<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>;

interface DismissReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DismissReportVariables): MutationRef<DismissReportData, DismissReportVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DismissReportVariables): MutationRef<DismissReportData, DismissReportVariables>;
  operationName: string;
}
export const dismissReportRef: DismissReportRef;

export function dismissReport(vars: DismissReportVariables): MutationPromise<DismissReportData, DismissReportVariables>;
export function dismissReport(dc: DataConnect, vars: DismissReportVariables): MutationPromise<DismissReportData, DismissReportVariables>;

interface RestorePetRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RestorePetVariables): MutationRef<RestorePetData, RestorePetVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RestorePetVariables): MutationRef<RestorePetData, RestorePetVariables>;
  operationName: string;
}
export const restorePetRef: RestorePetRef;

export function restorePet(vars: RestorePetVariables): MutationPromise<RestorePetData, RestorePetVariables>;
export function restorePet(dc: DataConnect, vars: RestorePetVariables): MutationPromise<RestorePetData, RestorePetVariables>;

