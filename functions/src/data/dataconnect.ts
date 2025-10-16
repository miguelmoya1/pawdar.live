import {
  ArchivePetByModeratorData,
  ArchivePetByModeratorVariables,
  connectorConfig,
  CreateNotificationData,
  CreateNotificationVariables,
  DismissReportData,
  DismissReportVariables,
  GetAllActivePetsData,
  GetPetForBackendData,
  GetPetForBackendVariables,
  GetPetReportCountData,
  GetPetReportCountVariables,
  GetPetsWithHighReportCountData,
  GetPetsWithHighReportCountVariables,
  GetRecentSightingsData,
  GetRecentSightingsVariables,
  GetSightingForNotificationData,
  GetSightingForNotificationVariables,
  GetUserForBackendData,
  GetUserForBackendVariables,
  MarkArchivedNotificationSentData,
  MarkArchivedNotificationSentVariables,
  MarkRestoredNotificationSentData,
  MarkRestoredNotificationSentVariables,
  MarkUnderReviewNotificationSentData,
  MarkUnderReviewNotificationSentVariables,
  ResolveReportAsRemovedData,
  ResolveReportAsRemovedVariables,
  RestorePetData,
  RestorePetVariables,
  SoftDeletePetData,
  SoftDeletePetVariables,
  UpdatePetReportCountData,
  UpdatePetReportCountVariables,
  UpdatePetReviewStatusData,
  UpdatePetReviewStatusVariables,
} from '@dataconnect/generated';
import { getApp, initializeApp } from 'firebase-admin/app';
import { ConnectorConfig, getDataConnect } from 'firebase-admin/data-connect';

const projectId = process.env.GCLOUD_PROJECT || process.env.PROJECT_ID || 'pawdar-6379f';

// Initialize Firebase Admin only if not already initialized
try {
  getApp();
} catch {
  initializeApp({
    projectId,
  });
}

const dataConnectConfig: ConnectorConfig = {
  serviceId: connectorConfig.service,
  location: connectorConfig.location,
};

const dataConnect = getDataConnect(dataConnectConfig);

export async function createNotification(params: CreateNotificationVariables) {
  return dataConnect.executeGraphql<CreateNotificationData, CreateNotificationVariables>(
    'CreateNotification',
    { variables: params },
  );
}

export async function updatePetReviewStatus(params: UpdatePetReviewStatusVariables) {
  return dataConnect.executeGraphql<UpdatePetReviewStatusData, UpdatePetReviewStatusVariables>(
    'UpdatePetReviewStatus',
    { variables: params },
  );
}

export async function updatePetReportCount(params: UpdatePetReportCountVariables) {
  return dataConnect.executeGraphql<UpdatePetReportCountData, UpdatePetReportCountVariables>(
    'UpdatePetReportCount',
    { variables: params },
  );
}

export async function archivePetByModerator(params: ArchivePetByModeratorVariables) {
  return dataConnect.executeGraphql<ArchivePetByModeratorData, ArchivePetByModeratorVariables>(
    'ArchivePetByModerator',
    { variables: params },
  );
}

export async function markUnderReviewNotificationSent(
  params: MarkUnderReviewNotificationSentVariables,
) {
  return dataConnect.executeGraphql<
    MarkUnderReviewNotificationSentData,
    MarkUnderReviewNotificationSentVariables
  >('MarkUnderReviewNotificationSent', { variables: params });
}

export async function markArchivedNotificationSent(params: MarkArchivedNotificationSentVariables) {
  return dataConnect.executeGraphql<
    MarkArchivedNotificationSentData,
    MarkArchivedNotificationSentVariables
  >('MarkArchivedNotificationSent', { variables: params });
}

export async function markRestoredNotificationSent(params: MarkRestoredNotificationSentVariables) {
  return dataConnect.executeGraphql<
    MarkRestoredNotificationSentData,
    MarkRestoredNotificationSentVariables
  >('MarkRestoredNotificationSent', { variables: params });
}

export async function softDeletePet(params: SoftDeletePetVariables) {
  return dataConnect.executeGraphql<SoftDeletePetData, SoftDeletePetVariables>('SoftDeletePet', {
    variables: params,
  });
}

/**
 * Backend-only queries (NO_ACCESS level)
 */

export async function getSightingForNotification(params: GetSightingForNotificationVariables) {
  return dataConnect.executeGraphql<
    GetSightingForNotificationData,
    GetSightingForNotificationVariables
  >('GetSightingForNotification', { variables: params });
}

export async function getPetReportCount(params: GetPetReportCountVariables) {
  return dataConnect.executeGraphql<GetPetReportCountData, GetPetReportCountVariables>(
    'GetPetReportCount',
    { variables: params },
  );
}

export async function getAllActivePets() {
  return dataConnect.executeGraphql<GetAllActivePetsData, Record<string, never>>(
    'GetAllActivePets',
    { variables: {} },
  );
}

export async function getRecentSightings(params: GetRecentSightingsVariables) {
  return dataConnect.executeGraphql<GetRecentSightingsData, GetRecentSightingsVariables>(
    'GetRecentSightings',
    { variables: params },
  );
}

export async function getPetsWithHighReportCount(params: GetPetsWithHighReportCountVariables) {
  return dataConnect.executeGraphql<
    GetPetsWithHighReportCountData,
    GetPetsWithHighReportCountVariables
  >('GetPetsWithHighReportCount', { variables: params });
}

export async function getPetForBackend(params: GetPetForBackendVariables) {
  return dataConnect.executeGraphql<GetPetForBackendData, GetPetForBackendVariables>(
    'GetPetForBackend',
    { variables: params },
  );
}

export async function getUserForBackend(params: GetUserForBackendVariables) {
  return dataConnect.executeGraphql<GetUserForBackendData, GetUserForBackendVariables>(
    'GetUserForBackend',
    { variables: params },
  );
}

/**
 * User-level mutations (should be called from frontend, included here for backend admin operations)
 * NOTE: These are @auth(level: USER) - only use when you need to perform admin actions
 */

export async function resolveReportAsRemoved(params: ResolveReportAsRemovedVariables) {
  return dataConnect.executeGraphql<ResolveReportAsRemovedData, ResolveReportAsRemovedVariables>(
    'ResolveReportAsRemoved',
    { variables: params },
  );
}

export async function dismissReport(params: DismissReportVariables) {
  return dataConnect.executeGraphql<DismissReportData, DismissReportVariables>('DismissReport', {
    variables: params,
  });
}

export async function restorePet(params: RestorePetVariables) {
  return dataConnect.executeGraphql<RestorePetData, RestorePetVariables>('RestorePet', {
    variables: params,
  });
}
