/*
  Warnings:

  - The values [PENDDING,CANCELED] on the enum `Status` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `canceledBy` on the `BookingCancellation` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[dayOfWeek]` on the table `WrokingHours` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Status_new" AS ENUM ('PENDING', 'COMFIRMED', 'CANCELLED', 'COMPLETED');
ALTER TABLE "public"."Booking" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Booking" ALTER COLUMN "status" TYPE "Status_new" USING ("status"::text::"Status_new");
ALTER TYPE "Status" RENAME TO "Status_old";
ALTER TYPE "Status_new" RENAME TO "Status";
DROP TYPE "public"."Status_old";
ALTER TABLE "Booking" ALTER COLUMN "status" SET DEFAULT 'PENDING';
COMMIT;

-- AlterTable
ALTER TABLE "Booking" ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "BookingCancellation" DROP COLUMN "canceledBy",
ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE UNIQUE INDEX "WrokingHours_dayOfWeek_key" ON "WrokingHours"("dayOfWeek");
