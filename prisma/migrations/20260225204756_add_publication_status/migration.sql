-- CreateEnum
CREATE TYPE "PublicationStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- AlterTable
ALTER TABLE "publications" ADD COLUMN     "status" "PublicationStatus" NOT NULL DEFAULT 'DRAFT';
