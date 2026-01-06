CREATE TYPE "public"."PetSex" AS ENUM('MALE', 'FEMALE');--> statement-breakpoint
CREATE TYPE "public"."PetSize" AS ENUM('SMALL', 'MEDIUM', 'LARGE');--> statement-breakpoint
CREATE TYPE "public"."PetStatus" AS ENUM('MISSING', 'FOUND', 'SAFE', 'ARCHIVED_BY_MODERATOR');--> statement-breakpoint
CREATE TYPE "public"."PetType" AS ENUM('DOG', 'CAT', 'BIRD', 'RODENT', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."ReportReason" AS ENUM('spam', 'inappropriate', 'duplicate', 'other');--> statement-breakpoint
CREATE TYPE "public"."ResolutionStatus" AS ENUM('none', 'dismissed', 'removed');--> statement-breakpoint
CREATE TYPE "public"."UserRole" AS ENUM('USER', 'ADMIN');--> statement-breakpoint
CREATE TABLE "notifications" (
	"id" text PRIMARY KEY NOT NULL,
	"uid" text NOT NULL,
	"type" text NOT NULL,
	"message" text NOT NULL,
	"petId" text,
	"isRead" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pets" (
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
	"location" "geography(Point, 4326)",
	"latitude" double precision,
	"longitude" double precision,
	"isUnderReview" boolean DEFAULT false NOT NULL,
	"reportCount" integer DEFAULT 0 NOT NULL,
	"ownerId" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	"deletedAt" timestamp
);
--> statement-breakpoint
CREATE TABLE "reports" (
	"id" text PRIMARY KEY NOT NULL,
	"petId" text NOT NULL,
	"reporterId" text NOT NULL,
	"reason" "ReportReason" NOT NULL,
	"message" text NOT NULL,
	"resolutionStatus" "ResolutionStatus" DEFAULT 'none',
	"resolutionNote" text,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sightings" (
	"id" text PRIMARY KEY NOT NULL,
	"petId" text NOT NULL,
	"userId" text NOT NULL,
	"message" text NOT NULL,
	"latitude" double precision NOT NULL,
	"longitude" double precision NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"deletedAt" timestamp
);
--> statement-breakpoint
CREATE TABLE "users" (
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
--> statement-breakpoint
CREATE INDEX "notifications_uid_idx" ON "notifications" USING btree ("uid");--> statement-breakpoint
CREATE INDEX "notifications_petId_idx" ON "notifications" USING btree ("petId");--> statement-breakpoint
CREATE INDEX "notifications_isRead_idx" ON "notifications" USING btree ("isRead");--> statement-breakpoint
CREATE INDEX "pets_location_idx" ON "pets" USING gist ("location");--> statement-breakpoint
CREATE INDEX "pets_ownerId_idx" ON "pets" USING btree ("ownerId");--> statement-breakpoint
CREATE INDEX "pets_status_idx" ON "pets" USING btree ("status");--> statement-breakpoint
CREATE INDEX "pets_type_idx" ON "pets" USING btree ("type");--> statement-breakpoint
CREATE INDEX "reports_petId_idx" ON "reports" USING btree ("petId");--> statement-breakpoint
CREATE INDEX "reports_reporterId_idx" ON "reports" USING btree ("reporterId");--> statement-breakpoint
CREATE INDEX "reports_resolutionStatus_idx" ON "reports" USING btree ("resolutionStatus");--> statement-breakpoint
CREATE INDEX "sightings_petId_idx" ON "sightings" USING btree ("petId");--> statement-breakpoint
CREATE INDEX "sightings_userId_idx" ON "sightings" USING btree ("userId");