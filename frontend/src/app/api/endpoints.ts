export const apiEndpoints = {
  users: {
    me: '/users/me',
    update: (userId: string) => `/users/${userId}`,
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
  admin: {
    stats: '/admin/stats',
    reports: '/admin/reports',
    reportById: (id: string) => `/admin/reports/${id}`,
    resolveReport: (id: string) => `/admin/reports/${id}/resolve`,
    users: '/admin/users',
    pets: '/admin/pets',
  },
} as const;
