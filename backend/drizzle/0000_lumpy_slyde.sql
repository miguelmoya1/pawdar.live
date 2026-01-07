-- 1. ACTIVAR EXTENSIÓN POSTGIS (Vital para la columna location)
CREATE EXTENSION IF NOT EXISTS postgis SCHEMA public;

-- 2. CREAR TIPOS (ENUMS) DE FORMA SEGURA
-- PostgreSQL no tiene "CREATE TYPE IF NOT EXISTS", así que usamos este bloque para evitar errores.

DO $$ BEGIN
    CREATE TYPE "public"."PetSex" AS ENUM('MALE', 'FEMALE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "public"."PetSize" AS ENUM('SMALL', 'MEDIUM', 'LARGE');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "public"."PetStatus" AS ENUM('MISSING', 'FOUND', 'SAFE', 'ARCHIVED_BY_MODERATOR');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "public"."PetType" AS ENUM('DOG', 'CAT', 'BIRD', 'RODENT', 'OTHER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "public"."ReportReason" AS ENUM('spam', 'inappropriate', 'duplicate', 'other');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "public"."ResolutionStatus" AS ENUM('none', 'dismissed', 'removed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE "public"."UserRole" AS ENUM('USER', 'ADMIN');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. CREAR TABLAS (Con IF NOT EXISTS)

CREATE TABLE IF NOT EXISTS "notifications" (
    "id" text PRIMARY KEY NOT NULL,
    "uid" text NOT NULL,
    "type" text NOT NULL,
    "message" text NOT NULL,
    "petId" text,
    "isRead" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "pets" (
    "id" text PRIMARY KEY NOT NULL,
    "name" text NOT NULL,
    "imagesUrl" text[] DEFAULT '{}' NOT NULL,
    "birthDate" text NOT NULL,
    "aiDescription" text,
    "aiTags" text[] DEFAULT '{}' NOT NULL,
    "description" text,
    "breed" text,
    "color" text,
    "sex" "PetSex",
    "size" "PetSize",
    "type" "PetType",
    "status" "PetStatus" DEFAULT 'SAFE' NOT NULL,
    "location" public.geography(Point, 4326), 
    "latitude" double precision,
    "longitude" double precision,
    "isUnderReview" boolean DEFAULT false NOT NULL,
    "reportCount" integer DEFAULT 0 NOT NULL,
    "ownerId" text NOT NULL,
    "createdAt" timestamp DEFAULT now() NOT NULL,
    "updatedAt" timestamp DEFAULT now() NOT NULL,
    "deletedAt" timestamp
);

CREATE TABLE IF NOT EXISTS "reports" (
    "id" text PRIMARY KEY NOT NULL,
    "petId" text NOT NULL,
    "reporterId" text NOT NULL,
    "reason" "ReportReason" NOT NULL,
    "message" text NOT NULL,
    "resolutionStatus" "ResolutionStatus" DEFAULT 'none',
    "resolutionNote" text,
    "createdAt" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "sightings" (
    "id" text PRIMARY KEY NOT NULL,
    "petId" text NOT NULL,
    "userId" text NOT NULL,
    "message" text NOT NULL,
    "latitude" double precision NOT NULL,
    "longitude" double precision NOT NULL,
    "createdAt" timestamp DEFAULT now() NOT NULL,
    "deletedAt" timestamp
);

CREATE TABLE IF NOT EXISTS "users" (
    "id" text PRIMARY KEY NOT NULL,
    "uid" text NOT NULL,
    "name" text NOT NULL,
    "email" text NOT NULL,
    "image" text,
    "role" "UserRole" DEFAULT 'USER' NOT NULL,
    "fcmTokens" text[] DEFAULT '{}' NOT NULL,
    "createdAt" timestamp DEFAULT now() NOT NULL,
    "updatedAt" timestamp DEFAULT now() NOT NULL,
    "deletedAt" timestamp,
    CONSTRAINT "users_uid_unique" UNIQUE("uid"),
    CONSTRAINT "users_email_unique" UNIQUE("email")
);

-- 4. CREAR ÍNDICES (Con IF NOT EXISTS)

CREATE INDEX IF NOT EXISTS "notifications_uid_idx" ON "notifications" USING btree ("uid");
CREATE INDEX IF NOT EXISTS "notifications_petId_idx" ON "notifications" USING btree ("petId");
CREATE INDEX IF NOT EXISTS "notifications_isRead_idx" ON "notifications" USING btree ("isRead");
CREATE INDEX IF NOT EXISTS "pets_location_idx" ON "pets" USING gist ("location");
CREATE INDEX IF NOT EXISTS "pets_ownerId_idx" ON "pets" USING btree ("ownerId");
CREATE INDEX IF NOT EXISTS "pets_status_idx" ON "pets" USING btree ("status");
CREATE INDEX IF NOT EXISTS "pets_type_idx" ON "pets" USING btree ("type");
CREATE INDEX IF NOT EXISTS "reports_petId_idx" ON "reports" USING btree ("petId");
CREATE INDEX IF NOT EXISTS "reports_reporterId_idx" ON "reports" USING btree ("reporterId");
CREATE INDEX IF NOT EXISTS "reports_resolutionStatus_idx" ON "reports" USING btree ("resolutionStatus");
CREATE INDEX IF NOT EXISTS "sightings_petId_idx" ON "sightings" USING btree ("petId");
CREATE INDEX IF NOT EXISTS "sightings_userId_idx" ON "sightings" USING btree ("userId");