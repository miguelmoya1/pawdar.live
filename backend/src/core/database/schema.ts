import { relations } from 'drizzle-orm';
import {
  boolean,
  customType,
  doublePrecision,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

// Enums
export const userRoleEnum = pgEnum('UserRole', ['USER', 'ADMIN']);
export const petTypeEnum = pgEnum('PetType', [
  'DOG',
  'CAT',
  'BIRD',
  'RODENT',
  'OTHER',
]);
export const petSexEnum = pgEnum('PetSex', ['MALE', 'FEMALE']);
export const petSizeEnum = pgEnum('PetSize', ['SMALL', 'MEDIUM', 'LARGE']);
export const petStatusEnum = pgEnum('PetStatus', [
  'MISSING',
  'FOUND',
  'SAFE',
  'ARCHIVED_BY_MODERATOR',
]);
export const reportReasonEnum = pgEnum('ReportReason', [
  'spam',
  'inappropriate',
  'duplicate',
  'other',
]);
export const resolutionStatusEnum = pgEnum('ResolutionStatus', [
  'none',
  'dismissed',
  'removed',
]);

// Custom Types
const geography = customType<{ data: string }>({
  dataType() {
    return 'geography(Point, 4326)';
  },
});

// Tables
export const users = pgTable('users', {
  id: text('id')
    .$defaultFn(() => crypto.randomUUID())
    .primaryKey(),
  uid: text('uid').notNull().unique(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  role: userRoleEnum('role').default('USER').notNull(),
  fcmTokens: text('fcmTokens').array().default([]).notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().notNull(),
  deletedAt: timestamp('deletedAt'),
});

export const pets = pgTable(
  'pets',
  {
    id: text('id')
      .$defaultFn(() => crypto.randomUUID())
      .primaryKey(),
    name: text('name').notNull(),
    imagesUrl: text('imagesUrl').array().default([]).notNull(),
    birthDate: text('birthDate').notNull(),
    aiDescription: text('aiDescription'),
    aiTags: text('aiTags').array().default([]).notNull(),
    description: text('description'),
    breed: text('breed'),
    color: text('color'),
    sex: petSexEnum('sex'),
    size: petSizeEnum('size'),
    type: petTypeEnum('type'),
    status: petStatusEnum('status').default('SAFE').notNull(),
    latitude: doublePrecision('latitude'),
    longitude: doublePrecision('longitude'),
    isUnderReview: boolean('isUnderReview').default(false).notNull(),
    location: geography('location'),
    reportCount: integer('reportCount').default(0).notNull(),
    ownerId: text('ownerId').notNull(),
    createdAt: timestamp('createdAt').defaultNow().notNull(),
    updatedAt: timestamp('updatedAt').defaultNow().notNull(),
    deletedAt: timestamp('deletedAt'),
  },
  (table) => ({
    locationIdx: index('pets_location_idx').using('gist', table.location),
    ownerIdIdx: index('pets_ownerId_idx').on(table.ownerId),
    statusIdx: index('pets_status_idx').on(table.status),
    typeIdx: index('pets_type_idx').on(table.type),
  }),
);

export const reports = pgTable(
  'reports',
  {
    id: text('id')
      .$defaultFn(() => crypto.randomUUID())
      .primaryKey(),
    petId: text('petId').notNull(),
    reporterId: text('reporterId').notNull(),
    reason: reportReasonEnum('reason').notNull(),
    message: text('message').notNull(),
    resolutionStatus: resolutionStatusEnum('resolutionStatus').default('none'),
    resolutionNote: text('resolutionNote'),
    createdAt: timestamp('createdAt').defaultNow().notNull(),
  },
  (table) => ({
    petIdIdx: index('reports_petId_idx').on(table.petId),
    reporterIdIdx: index('reports_reporterId_idx').on(table.reporterId),
    resolutionStatusIdx: index('reports_resolutionStatus_idx').on(
      table.resolutionStatus,
    ),
  }),
);

export const sightings = pgTable(
  'sightings',
  {
    id: text('id')
      .$defaultFn(() => crypto.randomUUID())
      .primaryKey(),
    petId: text('petId').notNull(),
    userId: text('userId').notNull(),
    message: text('message').notNull(),
    latitude: doublePrecision('latitude').notNull(),
    longitude: doublePrecision('longitude').notNull(),
    createdAt: timestamp('createdAt').defaultNow().notNull(),
  },
  (table) => ({
    petIdIdx: index('sightings_petId_idx').on(table.petId),
    userIdIdx: index('sightings_userId_idx').on(table.userId),
  }),
);

export const notifications = pgTable(
  'notifications',
  {
    id: text('id')
      .$defaultFn(() => crypto.randomUUID())
      .primaryKey(),
    uid: text('uid').notNull(),
    type: text('type').notNull(),
    message: text('message').notNull(),
    petId: text('petId'),
    isRead: boolean('isRead').default(false).notNull(),
    createdAt: timestamp('createdAt').defaultNow().notNull(),
  },
  (table) => ({
    uidIdx: index('notifications_uid_idx').on(table.uid),
    petIdIdx: index('notifications_petId_idx').on(table.petId),
    isReadIdx: index('notifications_isRead_idx').on(table.isRead),
  }),
);

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  pets: many(pets),
  reports: many(reports),
  sightings: many(sightings),
  notifications: many(notifications),
}));

export const petsRelations = relations(pets, ({ one, many }) => ({
  owner: one(users, {
    fields: [pets.ownerId],
    references: [users.id],
  }),
  reports: many(reports),
  sightings: many(sightings),
  notifications: many(notifications),
}));

export const reportsRelations = relations(reports, ({ one }) => ({
  pet: one(pets, {
    fields: [reports.petId],
    references: [pets.id],
  }),
  reporter: one(users, {
    fields: [reports.reporterId],
    references: [users.id],
  }),
}));

export const sightingsRelations = relations(sightings, ({ one }) => ({
  pet: one(pets, {
    fields: [sightings.petId],
    references: [pets.id],
  }),
  user: one(users, {
    fields: [sightings.userId],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.uid],
    references: [users.id],
  }),
  pet: one(pets, {
    fields: [notifications.petId],
    references: [pets.id],
  }),
}));

// Types
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Pet = typeof pets.$inferSelect;
export type NewPet = typeof pets.$inferInsert;
export type Report = typeof reports.$inferSelect;
export type NewReport = typeof reports.$inferInsert;
export type Sighting = typeof sightings.$inferSelect;
export type NewSighting = typeof sightings.$inferInsert;
export type Notification = typeof notifications.$inferSelect;
export type NewNotification = typeof notifications.$inferInsert;
