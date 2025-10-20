import {queryRef, executeQuery, mutationRef, executeMutation, validateArgs} from "firebase/data-connect";

export const PetSex = {
  MALE: "MALE",
  FEMALE: "FEMALE",
};

export const PetSize = {
  SMALL: "SMALL",
  MEDIUM: "MEDIUM",
  LARGE: "LARGE",
};

export const PetStatus = {
  MISSING: "MISSING",
  FOUND: "FOUND",
  SAFE: "SAFE",
  ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR",
};

export const PetType = {
  DOG: "DOG",
  CAT: "CAT",
  BIRD: "BIRD",
  RODENT: "RODENT",
  OTHER: "OTHER",
};

export const UserRole = {
  ADMIN: "ADMIN",
  USER: "USER",
};

export const connectorConfig = {
  connector: "connector",
  service: "pawdarlive",
  location: "europe-west1",
};

export const upsertUserRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpsertUser", inputVars);
};
upsertUserRef.operationName = "UpsertUser";

export function upsertUser(dcOrVars, vars) {
  return executeMutation(upsertUserRef(dcOrVars, vars));
}

export const updateUserFcmTokensRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdateUserFcmTokens", inputVars);
};
updateUserFcmTokensRef.operationName = "UpdateUserFcmTokens";

export function updateUserFcmTokens(dcOrVars, vars) {
  return executeMutation(updateUserFcmTokensRef(dcOrVars, vars));
}

export const createPetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreatePet", inputVars);
};
createPetRef.operationName = "CreatePet";

export function createPet(dcOrVars, vars) {
  return executeMutation(createPetRef(dcOrVars, vars));
}

export const updatePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePet", inputVars);
};
updatePetRef.operationName = "UpdatePet";

export function updatePet(dcOrVars, vars) {
  return executeMutation(updatePetRef(dcOrVars, vars));
}

export const updatePetLocationRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePetLocation", inputVars);
};
updatePetLocationRef.operationName = "UpdatePetLocation";

export function updatePetLocation(dcOrVars, vars) {
  return executeMutation(updatePetLocationRef(dcOrVars, vars));
}

export const markPetAsMissingRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkPetAsMissing", inputVars);
};
markPetAsMissingRef.operationName = "MarkPetAsMissing";

export function markPetAsMissing(dcOrVars, vars) {
  return executeMutation(markPetAsMissingRef(dcOrVars, vars));
}

export const markPetAsFoundRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkPetAsFound", inputVars);
};
markPetAsFoundRef.operationName = "MarkPetAsFound";

export function markPetAsFound(dcOrVars, vars) {
  return executeMutation(markPetAsFoundRef(dcOrVars, vars));
}

export const markPetAsSafeRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkPetAsSafe", inputVars);
};
markPetAsSafeRef.operationName = "MarkPetAsSafe";

export function markPetAsSafe(dcOrVars, vars) {
  return executeMutation(markPetAsSafeRef(dcOrVars, vars));
}

export const deletePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "DeletePet", inputVars);
};
deletePetRef.operationName = "DeletePet";

export function deletePet(dcOrVars, vars) {
  return executeMutation(deletePetRef(dcOrVars, vars));
}

export const createSightingRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreateSighting", inputVars);
};
createSightingRef.operationName = "CreateSighting";

export function createSighting(dcOrVars, vars) {
  return executeMutation(createSightingRef(dcOrVars, vars));
}

export const createReportRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreateReport", inputVars);
};
createReportRef.operationName = "CreateReport";

export function createReport(dcOrVars, vars) {
  return executeMutation(createReportRef(dcOrVars, vars));
}

export const markNotificationAsReadRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkNotificationAsRead", inputVars);
};
markNotificationAsReadRef.operationName = "MarkNotificationAsRead";

export function markNotificationAsRead(dcOrVars, vars) {
  return executeMutation(markNotificationAsReadRef(dcOrVars, vars));
}

export const markAllNotificationsAsReadRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkAllNotificationsAsRead", inputVars);
};
markAllNotificationsAsReadRef.operationName = "MarkAllNotificationsAsRead";

export function markAllNotificationsAsRead(dcOrVars, vars) {
  return executeMutation(markAllNotificationsAsReadRef(dcOrVars, vars));
}

export const createNotificationRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreateNotification", inputVars);
};
createNotificationRef.operationName = "CreateNotification";

export function createNotification(dcOrVars, vars) {
  return executeMutation(createNotificationRef(dcOrVars, vars));
}

export const updatePetReviewStatusRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePetReviewStatus", inputVars);
};
updatePetReviewStatusRef.operationName = "UpdatePetReviewStatus";

export function updatePetReviewStatus(dcOrVars, vars) {
  return executeMutation(updatePetReviewStatusRef(dcOrVars, vars));
}

export const updatePetReportCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePetReportCount", inputVars);
};
updatePetReportCountRef.operationName = "UpdatePetReportCount";

export function updatePetReportCount(dcOrVars, vars) {
  return executeMutation(updatePetReportCountRef(dcOrVars, vars));
}

export const archivePetByModeratorRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "ArchivePetByModerator", inputVars);
};
archivePetByModeratorRef.operationName = "ArchivePetByModerator";

export function archivePetByModerator(dcOrVars, vars) {
  return executeMutation(archivePetByModeratorRef(dcOrVars, vars));
}

export const markUnderReviewNotificationSentRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkUnderReviewNotificationSent", inputVars);
};
markUnderReviewNotificationSentRef.operationName = "MarkUnderReviewNotificationSent";

export function markUnderReviewNotificationSent(dcOrVars, vars) {
  return executeMutation(markUnderReviewNotificationSentRef(dcOrVars, vars));
}

export const markArchivedNotificationSentRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkArchivedNotificationSent", inputVars);
};
markArchivedNotificationSentRef.operationName = "MarkArchivedNotificationSent";

export function markArchivedNotificationSent(dcOrVars, vars) {
  return executeMutation(markArchivedNotificationSentRef(dcOrVars, vars));
}

export const markRestoredNotificationSentRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkRestoredNotificationSent", inputVars);
};
markRestoredNotificationSentRef.operationName = "MarkRestoredNotificationSent";

export function markRestoredNotificationSent(dcOrVars, vars) {
  return executeMutation(markRestoredNotificationSentRef(dcOrVars, vars));
}

export const deleteOldNotificationsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "DeleteOldNotifications", inputVars);
};
deleteOldNotificationsRef.operationName = "DeleteOldNotifications";

export function deleteOldNotifications(dcOrVars, vars) {
  return executeMutation(deleteOldNotificationsRef(dcOrVars, vars));
}

export const softDeletePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "SoftDeletePet", inputVars);
};
softDeletePetRef.operationName = "SoftDeletePet";

export function softDeletePet(dcOrVars, vars) {
  return executeMutation(softDeletePetRef(dcOrVars, vars));
}

export const resolveReportAsRemovedRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "ResolveReportAsRemoved", inputVars);
};
resolveReportAsRemovedRef.operationName = "ResolveReportAsRemoved";

export function resolveReportAsRemoved(dcOrVars, vars) {
  return executeMutation(resolveReportAsRemovedRef(dcOrVars, vars));
}

export const dismissReportRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "DismissReport", inputVars);
};
dismissReportRef.operationName = "DismissReport";

export function dismissReport(dcOrVars, vars) {
  return executeMutation(dismissReportRef(dcOrVars, vars));
}

export const restorePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "RestorePet", inputVars);
};
restorePetRef.operationName = "RestorePet";

export function restorePet(dcOrVars, vars) {
  return executeMutation(restorePetRef(dcOrVars, vars));
}

export const getCurrentUserRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetCurrentUser");
};
getCurrentUserRef.operationName = "GetCurrentUser";

export function getCurrentUser(dc) {
  return executeQuery(getCurrentUserRef(dc));
}

export const getMyPetsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetMyPets", inputVars);
};
getMyPetsRef.operationName = "GetMyPets";

export function getMyPets(dcOrVars, vars) {
  return executeQuery(getMyPetsRef(dcOrVars, vars));
}

export const getPetByIdRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetById", inputVars);
};
getPetByIdRef.operationName = "GetPetById";

export function getPetById(dcOrVars, vars) {
  return executeQuery(getPetByIdRef(dcOrVars, vars));
}

export const getPetByIdForOwnerRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetByIdForOwner", inputVars);
};
getPetByIdForOwnerRef.operationName = "GetPetByIdForOwner";

export function getPetByIdForOwner(dcOrVars, vars) {
  return executeQuery(getPetByIdForOwnerRef(dcOrVars, vars));
}

export const getAllPetsNearbyRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetAllPetsNearby", inputVars);
};
getAllPetsNearbyRef.operationName = "GetAllPetsNearby";

export function getAllPetsNearby(dcOrVars, vars) {
  return executeQuery(getAllPetsNearbyRef(dcOrVars, vars));
}

export const getMissingPetsNearbyRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetMissingPetsNearby", inputVars);
};
getMissingPetsNearbyRef.operationName = "GetMissingPetsNearby";

export function getMissingPetsNearby(dcOrVars, vars) {
  return executeQuery(getMissingPetsNearbyRef(dcOrVars, vars));
}

export const getSightingsByPetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetSightingsByPet", inputVars);
};
getSightingsByPetRef.operationName = "GetSightingsByPet";

export function getSightingsByPet(dcOrVars, vars) {
  return executeQuery(getSightingsByPetRef(dcOrVars, vars));
}

export const getMyNotificationsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetMyNotifications", inputVars);
};
getMyNotificationsRef.operationName = "GetMyNotifications";

export function getMyNotifications(dcOrVars, vars) {
  return executeQuery(getMyNotificationsRef(dcOrVars, vars));
}

export const getUnreadNotificationsCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetUnreadNotificationsCount", inputVars);
};
getUnreadNotificationsCountRef.operationName = "GetUnreadNotificationsCount";

export function getUnreadNotificationsCount(dcOrVars, vars) {
  return executeQuery(getUnreadNotificationsCountRef(dcOrVars, vars));
}

export const getOldNotificationsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetOldNotifications", inputVars);
};
getOldNotificationsRef.operationName = "GetOldNotifications";

export function getOldNotifications(dcOrVars, vars) {
  return executeQuery(getOldNotificationsRef(dcOrVars, vars));
}

export const getPendingReportsRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPendingReports");
};
getPendingReportsRef.operationName = "GetPendingReports";

export function getPendingReports(dc) {
  return executeQuery(getPendingReportsRef(dc));
}

export const getPetsUnderReviewRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetsUnderReview");
};
getPetsUnderReviewRef.operationName = "GetPetsUnderReview";

export function getPetsUnderReview(dc) {
  return executeQuery(getPetsUnderReviewRef(dc));
}

export const getArchivedPetsRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetArchivedPets");
};
getArchivedPetsRef.operationName = "GetArchivedPets";

export function getArchivedPets(dc) {
  return executeQuery(getArchivedPetsRef(dc));
}

export const getAllActivePetsRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetAllActivePets");
};
getAllActivePetsRef.operationName = "GetAllActivePets";

export function getAllActivePets(dc) {
  return executeQuery(getAllActivePetsRef(dc));
}

export const getRecentSightingsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetRecentSightings", inputVars);
};
getRecentSightingsRef.operationName = "GetRecentSightings";

export function getRecentSightings(dcOrVars, vars) {
  return executeQuery(getRecentSightingsRef(dcOrVars, vars));
}

export const getPetsWithHighReportCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetsWithHighReportCount", inputVars);
};
getPetsWithHighReportCountRef.operationName = "GetPetsWithHighReportCount";

export function getPetsWithHighReportCount(dcOrVars, vars) {
  return executeQuery(getPetsWithHighReportCountRef(dcOrVars, vars));
}

export const getSightingForNotificationRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetSightingForNotification", inputVars);
};
getSightingForNotificationRef.operationName = "GetSightingForNotification";

export function getSightingForNotification(dcOrVars, vars) {
  return executeQuery(getSightingForNotificationRef(dcOrVars, vars));
}

export const getPetReportCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetReportCount", inputVars);
};
getPetReportCountRef.operationName = "GetPetReportCount";

export function getPetReportCount(dcOrVars, vars) {
  return executeQuery(getPetReportCountRef(dcOrVars, vars));
}

export const getPetForBackendRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetForBackend", inputVars);
};
getPetForBackendRef.operationName = "GetPetForBackend";

export function getPetForBackend(dcOrVars, vars) {
  return executeQuery(getPetForBackendRef(dcOrVars, vars));
}

export const getUserForBackendRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetUserForBackend", inputVars);
};
getUserForBackendRef.operationName = "GetUserForBackend";

export function getUserForBackend(dcOrVars, vars) {
  return executeQuery(getUserForBackendRef(dcOrVars, vars));
}

