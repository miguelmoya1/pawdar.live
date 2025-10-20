import { UpsertUserData, UpsertUserVariables, UpdateUserFcmTokensData, UpdateUserFcmTokensVariables, CreatePetData, CreatePetVariables, UpdatePetData, UpdatePetVariables, UpdatePetLocationData, UpdatePetLocationVariables, MarkPetAsMissingData, MarkPetAsMissingVariables, MarkPetAsFoundData, MarkPetAsFoundVariables, MarkPetAsSafeData, MarkPetAsSafeVariables, DeletePetData, DeletePetVariables, CreateSightingData, CreateSightingVariables, CreateReportData, CreateReportVariables, MarkNotificationAsReadData, MarkNotificationAsReadVariables, MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables, CreateNotificationData, CreateNotificationVariables, UpdatePetReviewStatusData, UpdatePetReviewStatusVariables, UpdatePetReportCountData, UpdatePetReportCountVariables, ArchivePetByModeratorData, ArchivePetByModeratorVariables, MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables, MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables, MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables, DeleteOldNotificationsData, DeleteOldNotificationsVariables, SoftDeletePetData, SoftDeletePetVariables, ResolveReportAsRemovedData, ResolveReportAsRemovedVariables, DismissReportData, DismissReportVariables, RestorePetData, RestorePetVariables, GetCurrentUserData, GetMyPetsData, GetMyPetsVariables, GetPetByIdData, GetPetByIdVariables, GetPetByIdForOwnerData, GetPetByIdForOwnerVariables, GetAllPetsNearbyData, GetAllPetsNearbyVariables, GetMissingPetsNearbyData, GetMissingPetsNearbyVariables, GetSightingsByPetData, GetSightingsByPetVariables, GetMyNotificationsData, GetMyNotificationsVariables, GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables, GetOldNotificationsData, GetOldNotificationsVariables, GetPendingReportsData, GetPetsUnderReviewData, GetArchivedPetsData, GetAllActivePetsData, GetRecentSightingsData, GetRecentSightingsVariables, GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables, GetSightingForNotificationData, GetSightingForNotificationVariables, GetPetReportCountData, GetPetReportCountVariables, GetPetForBackendData, GetPetForBackendVariables, GetUserForBackendData, GetUserForBackendVariables } from '../';
import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise} from '@angular/fire/data-connect';
import { CreateQueryResult, CreateMutationResult} from '@tanstack/angular-query-experimental';
import { CreateDataConnectQueryResult, CreateDataConnectQueryOptions, CreateDataConnectMutationResult, DataConnectMutationOptionsUndefinedMutationFn } from '@tanstack-query-firebase/angular/data-connect';
import { FirebaseError } from 'firebase/app';
import { Injector } from '@angular/core';

type UpsertUserOptions = DataConnectMutationOptionsUndefinedMutationFn<UpsertUserData, FirebaseError, UpsertUserVariables>;
export function injectUpsertUser(options?: UpsertUserOptions, injector?: Injector): CreateDataConnectMutationResult<UpsertUserData, UpsertUserVariables, UpsertUserVariables>;

type UpdateUserFcmTokensOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdateUserFcmTokensData, FirebaseError, UpdateUserFcmTokensVariables>;
export function injectUpdateUserFcmTokens(options?: UpdateUserFcmTokensOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateUserFcmTokensData, UpdateUserFcmTokensVariables, UpdateUserFcmTokensVariables>;

type CreatePetOptions = DataConnectMutationOptionsUndefinedMutationFn<CreatePetData, FirebaseError, CreatePetVariables>;
export function injectCreatePet(options?: CreatePetOptions, injector?: Injector): CreateDataConnectMutationResult<CreatePetData, CreatePetVariables, CreatePetVariables>;

type UpdatePetOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdatePetData, FirebaseError, UpdatePetVariables>;
export function injectUpdatePet(options?: UpdatePetOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetData, UpdatePetVariables, UpdatePetVariables>;

type UpdatePetLocationOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdatePetLocationData, FirebaseError, UpdatePetLocationVariables>;
export function injectUpdatePetLocation(options?: UpdatePetLocationOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetLocationData, UpdatePetLocationVariables, UpdatePetLocationVariables>;

type MarkPetAsMissingOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkPetAsMissingData, FirebaseError, MarkPetAsMissingVariables>;
export function injectMarkPetAsMissing(options?: MarkPetAsMissingOptions, injector?: Injector): CreateDataConnectMutationResult<MarkPetAsMissingData, MarkPetAsMissingVariables, MarkPetAsMissingVariables>;

type MarkPetAsFoundOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkPetAsFoundData, FirebaseError, MarkPetAsFoundVariables>;
export function injectMarkPetAsFound(options?: MarkPetAsFoundOptions, injector?: Injector): CreateDataConnectMutationResult<MarkPetAsFoundData, MarkPetAsFoundVariables, MarkPetAsFoundVariables>;

type MarkPetAsSafeOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkPetAsSafeData, FirebaseError, MarkPetAsSafeVariables>;
export function injectMarkPetAsSafe(options?: MarkPetAsSafeOptions, injector?: Injector): CreateDataConnectMutationResult<MarkPetAsSafeData, MarkPetAsSafeVariables, MarkPetAsSafeVariables>;

type DeletePetOptions = DataConnectMutationOptionsUndefinedMutationFn<DeletePetData, FirebaseError, DeletePetVariables>;
export function injectDeletePet(options?: DeletePetOptions, injector?: Injector): CreateDataConnectMutationResult<DeletePetData, DeletePetVariables, DeletePetVariables>;

type CreateSightingOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateSightingData, FirebaseError, CreateSightingVariables>;
export function injectCreateSighting(options?: CreateSightingOptions, injector?: Injector): CreateDataConnectMutationResult<CreateSightingData, CreateSightingVariables, CreateSightingVariables>;

type CreateReportOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateReportData, FirebaseError, CreateReportVariables>;
export function injectCreateReport(options?: CreateReportOptions, injector?: Injector): CreateDataConnectMutationResult<CreateReportData, CreateReportVariables, CreateReportVariables>;

type MarkNotificationAsReadOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkNotificationAsReadData, FirebaseError, MarkNotificationAsReadVariables>;
export function injectMarkNotificationAsRead(options?: MarkNotificationAsReadOptions, injector?: Injector): CreateDataConnectMutationResult<MarkNotificationAsReadData, MarkNotificationAsReadVariables, MarkNotificationAsReadVariables>;

type MarkAllNotificationsAsReadOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkAllNotificationsAsReadData, FirebaseError, MarkAllNotificationsAsReadVariables>;
export function injectMarkAllNotificationsAsRead(options?: MarkAllNotificationsAsReadOptions, injector?: Injector): CreateDataConnectMutationResult<MarkAllNotificationsAsReadData, MarkAllNotificationsAsReadVariables, MarkAllNotificationsAsReadVariables>;

type CreateNotificationOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateNotificationData, FirebaseError, CreateNotificationVariables>;
export function injectCreateNotification(options?: CreateNotificationOptions, injector?: Injector): CreateDataConnectMutationResult<CreateNotificationData, CreateNotificationVariables, CreateNotificationVariables>;

type UpdatePetReviewStatusOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdatePetReviewStatusData, FirebaseError, UpdatePetReviewStatusVariables>;
export function injectUpdatePetReviewStatus(options?: UpdatePetReviewStatusOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables, UpdatePetReviewStatusVariables>;

type UpdatePetReportCountOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdatePetReportCountData, FirebaseError, UpdatePetReportCountVariables>;
export function injectUpdatePetReportCount(options?: UpdatePetReportCountOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePetReportCountData, UpdatePetReportCountVariables, UpdatePetReportCountVariables>;

type ArchivePetByModeratorOptions = DataConnectMutationOptionsUndefinedMutationFn<ArchivePetByModeratorData, FirebaseError, ArchivePetByModeratorVariables>;
export function injectArchivePetByModerator(options?: ArchivePetByModeratorOptions, injector?: Injector): CreateDataConnectMutationResult<ArchivePetByModeratorData, ArchivePetByModeratorVariables, ArchivePetByModeratorVariables>;

type MarkUnderReviewNotificationSentOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkUnderReviewNotificationSentData, FirebaseError, MarkUnderReviewNotificationSentVariables>;
export function injectMarkUnderReviewNotificationSent(options?: MarkUnderReviewNotificationSentOptions, injector?: Injector): CreateDataConnectMutationResult<MarkUnderReviewNotificationSentData, MarkUnderReviewNotificationSentVariables, MarkUnderReviewNotificationSentVariables>;

type MarkArchivedNotificationSentOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkArchivedNotificationSentData, FirebaseError, MarkArchivedNotificationSentVariables>;
export function injectMarkArchivedNotificationSent(options?: MarkArchivedNotificationSentOptions, injector?: Injector): CreateDataConnectMutationResult<MarkArchivedNotificationSentData, MarkArchivedNotificationSentVariables, MarkArchivedNotificationSentVariables>;

type MarkRestoredNotificationSentOptions = DataConnectMutationOptionsUndefinedMutationFn<MarkRestoredNotificationSentData, FirebaseError, MarkRestoredNotificationSentVariables>;
export function injectMarkRestoredNotificationSent(options?: MarkRestoredNotificationSentOptions, injector?: Injector): CreateDataConnectMutationResult<MarkRestoredNotificationSentData, MarkRestoredNotificationSentVariables, MarkRestoredNotificationSentVariables>;

type DeleteOldNotificationsOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteOldNotificationsData, FirebaseError, DeleteOldNotificationsVariables>;
export function injectDeleteOldNotifications(options?: DeleteOldNotificationsOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteOldNotificationsData, DeleteOldNotificationsVariables, DeleteOldNotificationsVariables>;

type SoftDeletePetOptions = DataConnectMutationOptionsUndefinedMutationFn<SoftDeletePetData, FirebaseError, SoftDeletePetVariables>;
export function injectSoftDeletePet(options?: SoftDeletePetOptions, injector?: Injector): CreateDataConnectMutationResult<SoftDeletePetData, SoftDeletePetVariables, SoftDeletePetVariables>;

type ResolveReportAsRemovedOptions = DataConnectMutationOptionsUndefinedMutationFn<ResolveReportAsRemovedData, FirebaseError, ResolveReportAsRemovedVariables>;
export function injectResolveReportAsRemoved(options?: ResolveReportAsRemovedOptions, injector?: Injector): CreateDataConnectMutationResult<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables, ResolveReportAsRemovedVariables>;

type DismissReportOptions = DataConnectMutationOptionsUndefinedMutationFn<DismissReportData, FirebaseError, DismissReportVariables>;
export function injectDismissReport(options?: DismissReportOptions, injector?: Injector): CreateDataConnectMutationResult<DismissReportData, DismissReportVariables, DismissReportVariables>;

type RestorePetOptions = DataConnectMutationOptionsUndefinedMutationFn<RestorePetData, FirebaseError, RestorePetVariables>;
export function injectRestorePet(options?: RestorePetOptions, injector?: Injector): CreateDataConnectMutationResult<RestorePetData, RestorePetVariables, RestorePetVariables>;

export type GetCurrentUserOptions = () => Omit<CreateDataConnectQueryOptions<GetCurrentUserData, undefined>, 'queryFn'>;
export function injectGetCurrentUser(options?: GetCurrentUserOptions, injector?: Injector): CreateDataConnectQueryResult<GetCurrentUserData, undefined>;

type GetMyPetsArgs = GetMyPetsVariables | (() => GetMyPetsVariables);
export type GetMyPetsOptions = () => Omit<CreateDataConnectQueryOptions<GetMyPetsData, GetMyPetsVariables>, 'queryFn'>;
export function injectGetMyPets(args: GetMyPetsArgs, options?: GetMyPetsOptions, injector?: Injector): CreateDataConnectQueryResult<GetMyPetsData, GetMyPetsVariables>;

type GetPetByIdArgs = GetPetByIdVariables | (() => GetPetByIdVariables);
export type GetPetByIdOptions = () => Omit<CreateDataConnectQueryOptions<GetPetByIdData, GetPetByIdVariables>, 'queryFn'>;
export function injectGetPetById(args: GetPetByIdArgs, options?: GetPetByIdOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetByIdData, GetPetByIdVariables>;

type GetPetByIdForOwnerArgs = GetPetByIdForOwnerVariables | (() => GetPetByIdForOwnerVariables);
export type GetPetByIdForOwnerOptions = () => Omit<CreateDataConnectQueryOptions<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>, 'queryFn'>;
export function injectGetPetByIdForOwner(args: GetPetByIdForOwnerArgs, options?: GetPetByIdForOwnerOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetByIdForOwnerData, GetPetByIdForOwnerVariables>;

type GetAllPetsNearbyArgs = GetAllPetsNearbyVariables | (() => GetAllPetsNearbyVariables);
export type GetAllPetsNearbyOptions = () => Omit<CreateDataConnectQueryOptions<GetAllPetsNearbyData, GetAllPetsNearbyVariables>, 'queryFn'>;
export function injectGetAllPetsNearby(args: GetAllPetsNearbyArgs, options?: GetAllPetsNearbyOptions, injector?: Injector): CreateDataConnectQueryResult<GetAllPetsNearbyData, GetAllPetsNearbyVariables>;

type GetMissingPetsNearbyArgs = GetMissingPetsNearbyVariables | (() => GetMissingPetsNearbyVariables);
export type GetMissingPetsNearbyOptions = () => Omit<CreateDataConnectQueryOptions<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>, 'queryFn'>;
export function injectGetMissingPetsNearby(args: GetMissingPetsNearbyArgs, options?: GetMissingPetsNearbyOptions, injector?: Injector): CreateDataConnectQueryResult<GetMissingPetsNearbyData, GetMissingPetsNearbyVariables>;

type GetSightingsByPetArgs = GetSightingsByPetVariables | (() => GetSightingsByPetVariables);
export type GetSightingsByPetOptions = () => Omit<CreateDataConnectQueryOptions<GetSightingsByPetData, GetSightingsByPetVariables>, 'queryFn'>;
export function injectGetSightingsByPet(args: GetSightingsByPetArgs, options?: GetSightingsByPetOptions, injector?: Injector): CreateDataConnectQueryResult<GetSightingsByPetData, GetSightingsByPetVariables>;

type GetMyNotificationsArgs = GetMyNotificationsVariables | (() => GetMyNotificationsVariables);
export type GetMyNotificationsOptions = () => Omit<CreateDataConnectQueryOptions<GetMyNotificationsData, GetMyNotificationsVariables>, 'queryFn'>;
export function injectGetMyNotifications(args: GetMyNotificationsArgs, options?: GetMyNotificationsOptions, injector?: Injector): CreateDataConnectQueryResult<GetMyNotificationsData, GetMyNotificationsVariables>;

type GetUnreadNotificationsCountArgs = GetUnreadNotificationsCountVariables | (() => GetUnreadNotificationsCountVariables);
export type GetUnreadNotificationsCountOptions = () => Omit<CreateDataConnectQueryOptions<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>, 'queryFn'>;
export function injectGetUnreadNotificationsCount(args: GetUnreadNotificationsCountArgs, options?: GetUnreadNotificationsCountOptions, injector?: Injector): CreateDataConnectQueryResult<GetUnreadNotificationsCountData, GetUnreadNotificationsCountVariables>;

type GetOldNotificationsArgs = GetOldNotificationsVariables | (() => GetOldNotificationsVariables);
export type GetOldNotificationsOptions = () => Omit<CreateDataConnectQueryOptions<GetOldNotificationsData, GetOldNotificationsVariables>, 'queryFn'>;
export function injectGetOldNotifications(args: GetOldNotificationsArgs, options?: GetOldNotificationsOptions, injector?: Injector): CreateDataConnectQueryResult<GetOldNotificationsData, GetOldNotificationsVariables>;

export type GetPendingReportsOptions = () => Omit<CreateDataConnectQueryOptions<GetPendingReportsData, undefined>, 'queryFn'>;
export function injectGetPendingReports(options?: GetPendingReportsOptions, injector?: Injector): CreateDataConnectQueryResult<GetPendingReportsData, undefined>;

export type GetPetsUnderReviewOptions = () => Omit<CreateDataConnectQueryOptions<GetPetsUnderReviewData, undefined>, 'queryFn'>;
export function injectGetPetsUnderReview(options?: GetPetsUnderReviewOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetsUnderReviewData, undefined>;

export type GetArchivedPetsOptions = () => Omit<CreateDataConnectQueryOptions<GetArchivedPetsData, undefined>, 'queryFn'>;
export function injectGetArchivedPets(options?: GetArchivedPetsOptions, injector?: Injector): CreateDataConnectQueryResult<GetArchivedPetsData, undefined>;

export type GetAllActivePetsOptions = () => Omit<CreateDataConnectQueryOptions<GetAllActivePetsData, undefined>, 'queryFn'>;
export function injectGetAllActivePets(options?: GetAllActivePetsOptions, injector?: Injector): CreateDataConnectQueryResult<GetAllActivePetsData, undefined>;

type GetRecentSightingsArgs = GetRecentSightingsVariables | (() => GetRecentSightingsVariables);
export type GetRecentSightingsOptions = () => Omit<CreateDataConnectQueryOptions<GetRecentSightingsData, GetRecentSightingsVariables>, 'queryFn'>;
export function injectGetRecentSightings(args: GetRecentSightingsArgs, options?: GetRecentSightingsOptions, injector?: Injector): CreateDataConnectQueryResult<GetRecentSightingsData, GetRecentSightingsVariables>;

type GetPetsWithHighReportCountArgs = GetPetsWithHighReportCountVariables | (() => GetPetsWithHighReportCountVariables);
export type GetPetsWithHighReportCountOptions = () => Omit<CreateDataConnectQueryOptions<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>, 'queryFn'>;
export function injectGetPetsWithHighReportCount(args: GetPetsWithHighReportCountArgs, options?: GetPetsWithHighReportCountOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetsWithHighReportCountData, GetPetsWithHighReportCountVariables>;

type GetSightingForNotificationArgs = GetSightingForNotificationVariables | (() => GetSightingForNotificationVariables);
export type GetSightingForNotificationOptions = () => Omit<CreateDataConnectQueryOptions<GetSightingForNotificationData, GetSightingForNotificationVariables>, 'queryFn'>;
export function injectGetSightingForNotification(args: GetSightingForNotificationArgs, options?: GetSightingForNotificationOptions, injector?: Injector): CreateDataConnectQueryResult<GetSightingForNotificationData, GetSightingForNotificationVariables>;

type GetPetReportCountArgs = GetPetReportCountVariables | (() => GetPetReportCountVariables);
export type GetPetReportCountOptions = () => Omit<CreateDataConnectQueryOptions<GetPetReportCountData, GetPetReportCountVariables>, 'queryFn'>;
export function injectGetPetReportCount(args: GetPetReportCountArgs, options?: GetPetReportCountOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetReportCountData, GetPetReportCountVariables>;

type GetPetForBackendArgs = GetPetForBackendVariables | (() => GetPetForBackendVariables);
export type GetPetForBackendOptions = () => Omit<CreateDataConnectQueryOptions<GetPetForBackendData, GetPetForBackendVariables>, 'queryFn'>;
export function injectGetPetForBackend(args: GetPetForBackendArgs, options?: GetPetForBackendOptions, injector?: Injector): CreateDataConnectQueryResult<GetPetForBackendData, GetPetForBackendVariables>;

type GetUserForBackendArgs = GetUserForBackendVariables | (() => GetUserForBackendVariables);
export type GetUserForBackendOptions = () => Omit<CreateDataConnectQueryOptions<GetUserForBackendData, GetUserForBackendVariables>, 'queryFn'>;
export function injectGetUserForBackend(args: GetUserForBackendArgs, options?: GetUserForBackendOptions, injector?: Injector): CreateDataConnectQueryResult<GetUserForBackendData, GetUserForBackendVariables>;
