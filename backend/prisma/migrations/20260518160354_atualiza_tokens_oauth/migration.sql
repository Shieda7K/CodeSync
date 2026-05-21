/*
  Warnings:

  - You are about to drop the column `blingApiKey` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "blingApiKey",
ADD COLUMN     "blingAccessToken" TEXT,
ADD COLUMN     "blingRefreshToken" TEXT,
ADD COLUMN     "blingTokenExpires" TIMESTAMP(3);
