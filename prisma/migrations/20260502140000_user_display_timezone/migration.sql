-- AlterTable
ALTER TABLE "User" ADD COLUMN "displayName" TEXT;
ALTER TABLE "User" ADD COLUMN "timeZone" TEXT NOT NULL DEFAULT 'Europe/London';
