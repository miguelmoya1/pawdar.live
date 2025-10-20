const {queryRef, executeQuery, mutationRef, executeMutation, validateArgs} = require("firebase/data-connect");

const PetSex = {
  MALE: "MALE",
  FEMALE: "FEMALE",
};
exports.PetSex = PetSex;

const PetSize = {
  SMALL: "SMALL",
  MEDIUM: "MEDIUM",
  LARGE: "LARGE",
};
exports.PetSize = PetSize;

const PetStatus = {
  MISSING: "MISSING",
  FOUND: "FOUND",
  SAFE: "SAFE",
  ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR",
};
exports.PetStatus = PetStatus;

const PetType = {
  DOG: "DOG",
  CAT: "CAT",
  BIRD: "BIRD",
  RODENT: "RODENT",
  OTHER: "OTHER",
};
exports.PetType = PetType;

const UserRole = {
  ADMIN: "ADMIN",
  USER: "USER",
};
exports.UserRole = UserRole;

const connectorConfig = {
  connector: "connector",
  service: "pawdarlive",
  location: "europe-west1",
};
exports.connectorConfig = connectorConfig;

const upsertUserRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpsertUser", inputVars);
};
upsertUserRef.operationName = "UpsertUser";
exports.upsertUserRef = upsertUserRef;

exports.upsertUser = function upsertUser(dcOrVars, vars) {
  return executeMutation(upsertUserRef(dcOrVars, vars));
};

const updateUserFcmTokensRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdateUserFcmTokens", inputVars);
};
updateUserFcmTokensRef.operationName = "UpdateUserFcmTokens";
exports.updateUserFcmTokensRef = updateUserFcmTokensRef;

exports.updateUserFcmTokens = function updateUserFcmTokens(dcOrVars, vars) {
  return executeMutation(updateUserFcmTokensRef(dcOrVars, vars));
};

const createPetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreatePet", inputVars);
};
createPetRef.operationName = "CreatePet";
exports.createPetRef = createPetRef;

exports.createPet = function createPet(dcOrVars, vars) {
  return executeMutation(createPetRef(dcOrVars, vars));
};

const updatePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePet", inputVars);
};
updatePetRef.operationName = "UpdatePet";
exports.updatePetRef = updatePetRef;

exports.updatePet = function updatePet(dcOrVars, vars) {
  return executeMutation(updatePetRef(dcOrVars, vars));
};

const updatePetLocationRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePetLocation", inputVars);
};
updatePetLocationRef.operationName = "UpdatePetLocation";
exports.updatePetLocationRef = updatePetLocationRef;

exports.updatePetLocation = function updatePetLocation(dcOrVars, vars) {
  return executeMutation(updatePetLocationRef(dcOrVars, vars));
};

const markPetAsMissingRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkPetAsMissing", inputVars);
};
markPetAsMissingRef.operationName = "MarkPetAsMissing";
exports.markPetAsMissingRef = markPetAsMissingRef;

exports.markPetAsMissing = function markPetAsMissing(dcOrVars, vars) {
  return executeMutation(markPetAsMissingRef(dcOrVars, vars));
};

const markPetAsFoundRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkPetAsFound", inputVars);
};
markPetAsFoundRef.operationName = "MarkPetAsFound";
exports.markPetAsFoundRef = markPetAsFoundRef;

exports.markPetAsFound = function markPetAsFound(dcOrVars, vars) {
  return executeMutation(markPetAsFoundRef(dcOrVars, vars));
};

const markPetAsSafeRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkPetAsSafe", inputVars);
};
markPetAsSafeRef.operationName = "MarkPetAsSafe";
exports.markPetAsSafeRef = markPetAsSafeRef;

exports.markPetAsSafe = function markPetAsSafe(dcOrVars, vars) {
  return executeMutation(markPetAsSafeRef(dcOrVars, vars));
};

const deletePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "DeletePet", inputVars);
};
deletePetRef.operationName = "DeletePet";
exports.deletePetRef = deletePetRef;

exports.deletePet = function deletePet(dcOrVars, vars) {
  return executeMutation(deletePetRef(dcOrVars, vars));
};

const createSightingRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreateSighting", inputVars);
};
createSightingRef.operationName = "CreateSighting";
exports.createSightingRef = createSightingRef;

exports.createSighting = function createSighting(dcOrVars, vars) {
  return executeMutation(createSightingRef(dcOrVars, vars));
};

const createReportRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreateReport", inputVars);
};
createReportRef.operationName = "CreateReport";
exports.createReportRef = createReportRef;

exports.createReport = function createReport(dcOrVars, vars) {
  return executeMutation(createReportRef(dcOrVars, vars));
};

const markNotificationAsReadRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkNotificationAsRead", inputVars);
};
markNotificationAsReadRef.operationName = "MarkNotificationAsRead";
exports.markNotificationAsReadRef = markNotificationAsReadRef;

exports.markNotificationAsRead = function markNotificationAsRead(dcOrVars, vars) {
  return executeMutation(markNotificationAsReadRef(dcOrVars, vars));
};

const markAllNotificationsAsReadRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkAllNotificationsAsRead", inputVars);
};
markAllNotificationsAsReadRef.operationName = "MarkAllNotificationsAsRead";
exports.markAllNotificationsAsReadRef = markAllNotificationsAsReadRef;

exports.markAllNotificationsAsRead = function markAllNotificationsAsRead(dcOrVars, vars) {
  return executeMutation(markAllNotificationsAsReadRef(dcOrVars, vars));
};

const createNotificationRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "CreateNotification", inputVars);
};
createNotificationRef.operationName = "CreateNotification";
exports.createNotificationRef = createNotificationRef;

exports.createNotification = function createNotification(dcOrVars, vars) {
  return executeMutation(createNotificationRef(dcOrVars, vars));
};

const updatePetReviewStatusRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePetReviewStatus", inputVars);
};
updatePetReviewStatusRef.operationName = "UpdatePetReviewStatus";
exports.updatePetReviewStatusRef = updatePetReviewStatusRef;

exports.updatePetReviewStatus = function updatePetReviewStatus(dcOrVars, vars) {
  return executeMutation(updatePetReviewStatusRef(dcOrVars, vars));
};

const updatePetReportCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "UpdatePetReportCount", inputVars);
};
updatePetReportCountRef.operationName = "UpdatePetReportCount";
exports.updatePetReportCountRef = updatePetReportCountRef;

exports.updatePetReportCount = function updatePetReportCount(dcOrVars, vars) {
  return executeMutation(updatePetReportCountRef(dcOrVars, vars));
};

const archivePetByModeratorRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "ArchivePetByModerator", inputVars);
};
archivePetByModeratorRef.operationName = "ArchivePetByModerator";
exports.archivePetByModeratorRef = archivePetByModeratorRef;

exports.archivePetByModerator = function archivePetByModerator(dcOrVars, vars) {
  return executeMutation(archivePetByModeratorRef(dcOrVars, vars));
};

const markUnderReviewNotificationSentRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkUnderReviewNotificationSent", inputVars);
};
markUnderReviewNotificationSentRef.operationName = "MarkUnderReviewNotificationSent";
exports.markUnderReviewNotificationSentRef = markUnderReviewNotificationSentRef;

exports.markUnderReviewNotificationSent = function markUnderReviewNotificationSent(dcOrVars, vars) {
  return executeMutation(markUnderReviewNotificationSentRef(dcOrVars, vars));
};

const markArchivedNotificationSentRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkArchivedNotificationSent", inputVars);
};
markArchivedNotificationSentRef.operationName = "MarkArchivedNotificationSent";
exports.markArchivedNotificationSentRef = markArchivedNotificationSentRef;

exports.markArchivedNotificationSent = function markArchivedNotificationSent(dcOrVars, vars) {
  return executeMutation(markArchivedNotificationSentRef(dcOrVars, vars));
};

const markRestoredNotificationSentRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "MarkRestoredNotificationSent", inputVars);
};
markRestoredNotificationSentRef.operationName = "MarkRestoredNotificationSent";
exports.markRestoredNotificationSentRef = markRestoredNotificationSentRef;

exports.markRestoredNotificationSent = function markRestoredNotificationSent(dcOrVars, vars) {
  return executeMutation(markRestoredNotificationSentRef(dcOrVars, vars));
};

const deleteOldNotificationsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "DeleteOldNotifications", inputVars);
};
deleteOldNotificationsRef.operationName = "DeleteOldNotifications";
exports.deleteOldNotificationsRef = deleteOldNotificationsRef;

exports.deleteOldNotifications = function deleteOldNotifications(dcOrVars, vars) {
  return executeMutation(deleteOldNotificationsRef(dcOrVars, vars));
};

const softDeletePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "SoftDeletePet", inputVars);
};
softDeletePetRef.operationName = "SoftDeletePet";
exports.softDeletePetRef = softDeletePetRef;

exports.softDeletePet = function softDeletePet(dcOrVars, vars) {
  return executeMutation(softDeletePetRef(dcOrVars, vars));
};

const resolveReportAsRemovedRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "ResolveReportAsRemoved", inputVars);
};
resolveReportAsRemovedRef.operationName = "ResolveReportAsRemoved";
exports.resolveReportAsRemovedRef = resolveReportAsRemovedRef;

exports.resolveReportAsRemoved = function resolveReportAsRemoved(dcOrVars, vars) {
  return executeMutation(resolveReportAsRemovedRef(dcOrVars, vars));
};

const dismissReportRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "DismissReport", inputVars);
};
dismissReportRef.operationName = "DismissReport";
exports.dismissReportRef = dismissReportRef;

exports.dismissReport = function dismissReport(dcOrVars, vars) {
  return executeMutation(dismissReportRef(dcOrVars, vars));
};

const restorePetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, "RestorePet", inputVars);
};
restorePetRef.operationName = "RestorePet";
exports.restorePetRef = restorePetRef;

exports.restorePet = function restorePet(dcOrVars, vars) {
  return executeMutation(restorePetRef(dcOrVars, vars));
};

const getCurrentUserRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetCurrentUser");
};
getCurrentUserRef.operationName = "GetCurrentUser";
exports.getCurrentUserRef = getCurrentUserRef;

exports.getCurrentUser = function getCurrentUser(dc) {
  return executeQuery(getCurrentUserRef(dc));
};

const getMyPetsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetMyPets", inputVars);
};
getMyPetsRef.operationName = "GetMyPets";
exports.getMyPetsRef = getMyPetsRef;

exports.getMyPets = function getMyPets(dcOrVars, vars) {
  return executeQuery(getMyPetsRef(dcOrVars, vars));
};

const getPetByIdRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetById", inputVars);
};
getPetByIdRef.operationName = "GetPetById";
exports.getPetByIdRef = getPetByIdRef;

exports.getPetById = function getPetById(dcOrVars, vars) {
  return executeQuery(getPetByIdRef(dcOrVars, vars));
};

const getPetByIdForOwnerRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetByIdForOwner", inputVars);
};
getPetByIdForOwnerRef.operationName = "GetPetByIdForOwner";
exports.getPetByIdForOwnerRef = getPetByIdForOwnerRef;

exports.getPetByIdForOwner = function getPetByIdForOwner(dcOrVars, vars) {
  return executeQuery(getPetByIdForOwnerRef(dcOrVars, vars));
};

const getAllPetsNearbyRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetAllPetsNearby", inputVars);
};
getAllPetsNearbyRef.operationName = "GetAllPetsNearby";
exports.getAllPetsNearbyRef = getAllPetsNearbyRef;

exports.getAllPetsNearby = function getAllPetsNearby(dcOrVars, vars) {
  return executeQuery(getAllPetsNearbyRef(dcOrVars, vars));
};

const getMissingPetsNearbyRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetMissingPetsNearby", inputVars);
};
getMissingPetsNearbyRef.operationName = "GetMissingPetsNearby";
exports.getMissingPetsNearbyRef = getMissingPetsNearbyRef;

exports.getMissingPetsNearby = function getMissingPetsNearby(dcOrVars, vars) {
  return executeQuery(getMissingPetsNearbyRef(dcOrVars, vars));
};

const getSightingsByPetRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetSightingsByPet", inputVars);
};
getSightingsByPetRef.operationName = "GetSightingsByPet";
exports.getSightingsByPetRef = getSightingsByPetRef;

exports.getSightingsByPet = function getSightingsByPet(dcOrVars, vars) {
  return executeQuery(getSightingsByPetRef(dcOrVars, vars));
};

const getMyNotificationsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetMyNotifications", inputVars);
};
getMyNotificationsRef.operationName = "GetMyNotifications";
exports.getMyNotificationsRef = getMyNotificationsRef;

exports.getMyNotifications = function getMyNotifications(dcOrVars, vars) {
  return executeQuery(getMyNotificationsRef(dcOrVars, vars));
};

const getUnreadNotificationsCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetUnreadNotificationsCount", inputVars);
};
getUnreadNotificationsCountRef.operationName = "GetUnreadNotificationsCount";
exports.getUnreadNotificationsCountRef = getUnreadNotificationsCountRef;

exports.getUnreadNotificationsCount = function getUnreadNotificationsCount(dcOrVars, vars) {
  return executeQuery(getUnreadNotificationsCountRef(dcOrVars, vars));
};

const getOldNotificationsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetOldNotifications", inputVars);
};
getOldNotificationsRef.operationName = "GetOldNotifications";
exports.getOldNotificationsRef = getOldNotificationsRef;

exports.getOldNotifications = function getOldNotifications(dcOrVars, vars) {
  return executeQuery(getOldNotificationsRef(dcOrVars, vars));
};

const getPendingReportsRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPendingReports");
};
getPendingReportsRef.operationName = "GetPendingReports";
exports.getPendingReportsRef = getPendingReportsRef;

exports.getPendingReports = function getPendingReports(dc) {
  return executeQuery(getPendingReportsRef(dc));
};

const getPetsUnderReviewRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetsUnderReview");
};
getPetsUnderReviewRef.operationName = "GetPetsUnderReview";
exports.getPetsUnderReviewRef = getPetsUnderReviewRef;

exports.getPetsUnderReview = function getPetsUnderReview(dc) {
  return executeQuery(getPetsUnderReviewRef(dc));
};

const getArchivedPetsRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetArchivedPets");
};
getArchivedPetsRef.operationName = "GetArchivedPets";
exports.getArchivedPetsRef = getArchivedPetsRef;

exports.getArchivedPets = function getArchivedPets(dc) {
  return executeQuery(getArchivedPetsRef(dc));
};

const getAllActivePetsRef = (dc) => {
  const {dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetAllActivePets");
};
getAllActivePetsRef.operationName = "GetAllActivePets";
exports.getAllActivePetsRef = getAllActivePetsRef;

exports.getAllActivePets = function getAllActivePets(dc) {
  return executeQuery(getAllActivePetsRef(dc));
};

const getRecentSightingsRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetRecentSightings", inputVars);
};
getRecentSightingsRef.operationName = "GetRecentSightings";
exports.getRecentSightingsRef = getRecentSightingsRef;

exports.getRecentSightings = function getRecentSightings(dcOrVars, vars) {
  return executeQuery(getRecentSightingsRef(dcOrVars, vars));
};

const getPetsWithHighReportCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetsWithHighReportCount", inputVars);
};
getPetsWithHighReportCountRef.operationName = "GetPetsWithHighReportCount";
exports.getPetsWithHighReportCountRef = getPetsWithHighReportCountRef;

exports.getPetsWithHighReportCount = function getPetsWithHighReportCount(dcOrVars, vars) {
  return executeQuery(getPetsWithHighReportCountRef(dcOrVars, vars));
};

const getSightingForNotificationRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetSightingForNotification", inputVars);
};
getSightingForNotificationRef.operationName = "GetSightingForNotification";
exports.getSightingForNotificationRef = getSightingForNotificationRef;

exports.getSightingForNotification = function getSightingForNotification(dcOrVars, vars) {
  return executeQuery(getSightingForNotificationRef(dcOrVars, vars));
};

const getPetReportCountRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetReportCount", inputVars);
};
getPetReportCountRef.operationName = "GetPetReportCount";
exports.getPetReportCountRef = getPetReportCountRef;

exports.getPetReportCount = function getPetReportCount(dcOrVars, vars) {
  return executeQuery(getPetReportCountRef(dcOrVars, vars));
};

const getPetForBackendRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetPetForBackend", inputVars);
};
getPetForBackendRef.operationName = "GetPetForBackend";
exports.getPetForBackendRef = getPetForBackendRef;

exports.getPetForBackend = function getPetForBackend(dcOrVars, vars) {
  return executeQuery(getPetForBackendRef(dcOrVars, vars));
};

const getUserForBackendRef = (dcOrVars, vars) => {
  const {dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, "GetUserForBackend", inputVars);
};
getUserForBackendRef.operationName = "GetUserForBackend";
exports.getUserForBackendRef = getUserForBackendRef;

exports.getUserForBackend = function getUserForBackend(dcOrVars, vars) {
  return executeQuery(getUserForBackendRef(dcOrVars, vars));
};
