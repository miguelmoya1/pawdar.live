import { upsertUserRef, updateUserFcmTokensRef, createPetRef, updatePetRef, updatePetLocationRef, markPetAsMissingRef, markPetAsFoundRef, markPetAsSafeRef, deletePetRef, createSightingRef, createReportRef, markNotificationAsReadRef, markAllNotificationsAsReadRef, createNotificationRef, updatePetReviewStatusRef, updatePetReportCountRef, archivePetByModeratorRef, markUnderReviewNotificationSentRef, markArchivedNotificationSentRef, markRestoredNotificationSentRef, deleteOldNotificationsRef, softDeletePetRef, resolveReportAsRemovedRef, dismissReportRef, restorePetRef, getCurrentUserRef, getMyPetsRef, getPetByIdRef, getPetByIdForOwnerRef, getAllPetsNearbyRef, getMissingPetsNearbyRef, getSightingsByPetRef, getMyNotificationsRef, getUnreadNotificationsCountRef, getOldNotificationsRef, getPendingReportsRef, getPetsUnderReviewRef, getArchivedPetsRef, getAllActivePetsRef, getRecentSightingsRef, getPetsWithHighReportCountRef, getSightingForNotificationRef, getPetReportCountRef, getPetForBackendRef, getUserForBackendRef } from '../../';
import { DataConnect, CallerSdkTypeEnum } from '@angular/fire/data-connect';
import { injectDataConnectQuery, injectDataConnectMutation } from '@tanstack-query-firebase/angular/data-connect';
import { inject, EnvironmentInjector } from '@angular/core';
export function injectUpsertUser(args, injector) {
  return injectDataConnectMutation(upsertUserRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdateUserFcmTokens(args, injector) {
  return injectDataConnectMutation(updateUserFcmTokensRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectCreatePet(args, injector) {
  return injectDataConnectMutation(createPetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdatePet(args, injector) {
  return injectDataConnectMutation(updatePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdatePetLocation(args, injector) {
  return injectDataConnectMutation(updatePetLocationRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkPetAsMissing(args, injector) {
  return injectDataConnectMutation(markPetAsMissingRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkPetAsFound(args, injector) {
  return injectDataConnectMutation(markPetAsFoundRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkPetAsSafe(args, injector) {
  return injectDataConnectMutation(markPetAsSafeRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeletePet(args, injector) {
  return injectDataConnectMutation(deletePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectCreateSighting(args, injector) {
  return injectDataConnectMutation(createSightingRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectCreateReport(args, injector) {
  return injectDataConnectMutation(createReportRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkNotificationAsRead(args, injector) {
  return injectDataConnectMutation(markNotificationAsReadRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkAllNotificationsAsRead(args, injector) {
  return injectDataConnectMutation(markAllNotificationsAsReadRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectCreateNotification(args, injector) {
  return injectDataConnectMutation(createNotificationRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdatePetReviewStatus(args, injector) {
  return injectDataConnectMutation(updatePetReviewStatusRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdatePetReportCount(args, injector) {
  return injectDataConnectMutation(updatePetReportCountRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectArchivePetByModerator(args, injector) {
  return injectDataConnectMutation(archivePetByModeratorRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkUnderReviewNotificationSent(args, injector) {
  return injectDataConnectMutation(markUnderReviewNotificationSentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkArchivedNotificationSent(args, injector) {
  return injectDataConnectMutation(markArchivedNotificationSentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectMarkRestoredNotificationSent(args, injector) {
  return injectDataConnectMutation(markRestoredNotificationSentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteOldNotifications(args, injector) {
  return injectDataConnectMutation(deleteOldNotificationsRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectSoftDeletePet(args, injector) {
  return injectDataConnectMutation(softDeletePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectResolveReportAsRemoved(args, injector) {
  return injectDataConnectMutation(resolveReportAsRemovedRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDismissReport(args, injector) {
  return injectDataConnectMutation(dismissReportRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectRestorePet(args, injector) {
  return injectDataConnectMutation(restorePetRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectGetCurrentUser(options, injector) {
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

export function injectGetMyPets(args, options, injector) {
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

export function injectGetPetById(args, options, injector) {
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

export function injectGetPetByIdForOwner(args, options, injector) {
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

export function injectGetAllPetsNearby(args, options, injector) {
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

export function injectGetMissingPetsNearby(args, options, injector) {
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

export function injectGetSightingsByPet(args, options, injector) {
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

export function injectGetMyNotifications(args, options, injector) {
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

export function injectGetUnreadNotificationsCount(args, options, injector) {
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

export function injectGetOldNotifications(args, options, injector) {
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

export function injectGetPendingReports(options, injector) {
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

export function injectGetPetsUnderReview(options, injector) {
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

export function injectGetArchivedPets(options, injector) {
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

export function injectGetAllActivePets(options, injector) {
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

export function injectGetRecentSightings(args, options, injector) {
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

export function injectGetPetsWithHighReportCount(args, options, injector) {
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

export function injectGetSightingForNotification(args, options, injector) {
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

export function injectGetPetReportCount(args, options, injector) {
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

export function injectGetPetForBackend(args, options, injector) {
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

export function injectGetUserForBackend(args, options, injector) {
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

