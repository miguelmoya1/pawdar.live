/**
 * API endpoint paths.
 * These are relative paths - the interceptor adds the base URL automatically.
 */
export const apiEndpoints = {
  users: {
    me: '/users/me',
  },
  pets: {
    nearby: '/pets/nearby',
    owned: '/pets/owned',
    byId: (petId: string) => `/pets/${petId}`,
    create: '/pets',
    update: (petId: string) => `/pets/${petId}`,
    updateStatus: (petId: string) => `/pets/${petId}/status`,
    delete: (petId: string) => `/pets/${petId}`,
  },
  sightings: {
    create: '/sightings',
  },
  reports: {
    create: '/reports',
  },
  notifications: {
    list: '/notifications',
    markRead: (id: string) => `/notifications/${id}/read`,
    markAllRead: '/notifications/read-all',
  },
} as const;
