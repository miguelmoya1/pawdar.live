const { getCurrentUserRef, getMyPetsRef, getPetByIdRef, getPetByIdForOwnerRef, getAllPetsNearbyRef, getMissingPetsNearbyRef, getSightingsByPetRef, getMyNotificationsRef, getUnreadNotificationsCountRef, getOldNotificationsRef, getPendingReportsRef, getPetsUnderReviewRef, getArchivedPetsRef, getAllActivePetsRef, getRecentSightingsRef, getPetsWithHighReportCountRef, getSightingForNotificationRef, getPetReportCountRef, getPetForBackendRef, getUserForBackendRef, upsertUserRef, updateUserFcmTokensRef, createPetRef, updatePetRef, updatePetLocationRef, markPetAsMissingRef, markPetAsFoundRef, markPetAsSafeRef, deletePetRef, createSightingRef, createReportRef, markNotificationAsReadRef, markAllNotificationsAsReadRef, createNotificationRef, updatePetReviewStatusRef, updatePetReportCountRef, archivePetByModeratorRef, markUnderReviewNotificationSentRef, markArchivedNotificationSentRef, markRestoredNotificationSentRef, deleteOldNotificationsRef, softDeletePetRef, resolveReportAsRemovedRef, dismissReportRef, restorePetRef } = require('../');
const { DataConnect, CallerSdkTypeEnum } = require('@angular/fire/data-connect');
const { injectDataConnectQuery, injectDataConnectMutation } = require('@tanstack-query-firebase/angular/data-connect');
const { inject, EnvironmentInjector } = require('@angular/core');

exports.injectGetCurrentUser = function injectGetCurrentUser(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getCurrentUserRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetMyPets = function injectGetMyPets(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getMyPetsRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetPetById = function injectGetPetById(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getPetByIdRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetPetByIdForOwner = function injectGetPetByIdForOwner(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getPetByIdForOwnerRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetAllPetsNearby = function injectGetAllPetsNearby(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getAllPetsNearbyRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetMissingPetsNearby = function injectGetMissingPetsNearby(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getMissingPetsNearbyRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetSightingsByPet = function injectGetSightingsByPet(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getSightingsByPetRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetMyNotifications = function injectGetMyNotifications(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getMyNotificationsRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetUnreadNotificationsCount = function injectGetUnreadNotificationsCount(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getUnreadNotificationsCountRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetOldNotifications = function injectGetOldNotifications(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getOldNotificationsRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetPendingReports = function injectGetPendingReports(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getPendingReportsRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetPetsUnderReview = function injectGetPetsUnderReview(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getPetsUnderReviewRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetArchivedPets = function injectGetArchivedPets(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getArchivedPetsRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetAllActivePets = function injectGetAllActivePets(options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getAllActivePetsRef(dc),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetRecentSightings = function injectGetRecentSightings(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getRecentSightingsRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetPetsWithHighReportCount = function injectGetPetsWithHighReportCount(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getPetsWithHighReportCountRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetSightingForNotification = function injectGetSightingForNotification(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getSightingForNotificationRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetPetReportCount = function injectGetPetReportCount(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getPetReportCountRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetPetForBackend = function injectGetPetForBackend(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getPetForBackendRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectGetUserForBackend = function injectGetUserForBackend(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  getUserForBackendRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpsertUser = function injectUpsertUser(args, injector) {
  return injectDataConnectMutation(upsertUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdateUserFcmTokens = function injectUpdateUserFcmTokens(args, injector) {
  return injectDataConnectMutation(updateUserFcmTokensRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreatePet = function injectCreatePet(args, injector) {
  return injectDataConnectMutation(createPetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdatePet = function injectUpdatePet(args, injector) {
  return injectDataConnectMutation(updatePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdatePetLocation = function injectUpdatePetLocation(args, injector) {
  return injectDataConnectMutation(updatePetLocationRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkPetAsMissing = function injectMarkPetAsMissing(args, injector) {
  return injectDataConnectMutation(markPetAsMissingRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkPetAsFound = function injectMarkPetAsFound(args, injector) {
  return injectDataConnectMutation(markPetAsFoundRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkPetAsSafe = function injectMarkPetAsSafe(args, injector) {
  return injectDataConnectMutation(markPetAsSafeRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeletePet = function injectDeletePet(args, injector) {
  return injectDataConnectMutation(deletePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateSighting = function injectCreateSighting(args, injector) {
  return injectDataConnectMutation(createSightingRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateReport = function injectCreateReport(args, injector) {
  return injectDataConnectMutation(createReportRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkNotificationAsRead = function injectMarkNotificationAsRead(args, injector) {
  return injectDataConnectMutation(markNotificationAsReadRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkAllNotificationsAsRead = function injectMarkAllNotificationsAsRead(args, injector) {
  return injectDataConnectMutation(markAllNotificationsAsReadRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectCreateNotification = function injectCreateNotification(args, injector) {
  return injectDataConnectMutation(createNotificationRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdatePetReviewStatus = function injectUpdatePetReviewStatus(args, injector) {
  return injectDataConnectMutation(updatePetReviewStatusRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectUpdatePetReportCount = function injectUpdatePetReportCount(args, injector) {
  return injectDataConnectMutation(updatePetReportCountRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectArchivePetByModerator = function injectArchivePetByModerator(args, injector) {
  return injectDataConnectMutation(archivePetByModeratorRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkUnderReviewNotificationSent = function injectMarkUnderReviewNotificationSent(args, injector) {
  return injectDataConnectMutation(markUnderReviewNotificationSentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkArchivedNotificationSent = function injectMarkArchivedNotificationSent(args, injector) {
  return injectDataConnectMutation(markArchivedNotificationSentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectMarkRestoredNotificationSent = function injectMarkRestoredNotificationSent(args, injector) {
  return injectDataConnectMutation(markRestoredNotificationSentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteOldNotifications = function injectDeleteOldNotifications(args, injector) {
  return injectDataConnectMutation(deleteOldNotificationsRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectSoftDeletePet = function injectSoftDeletePet(args, injector) {
  return injectDataConnectMutation(softDeletePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectResolveReportAsRemoved = function injectResolveReportAsRemoved(args, injector) {
  return injectDataConnectMutation(resolveReportAsRemovedRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDismissReport = function injectDismissReport(args, injector) {
  return injectDataConnectMutation(dismissReportRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectRestorePet = function injectRestorePet(args, injector) {
  return injectDataConnectMutation(restorePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

