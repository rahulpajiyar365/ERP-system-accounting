/*
  Warnings:

  - A unique constraint covering the columns `[id,companyId]` on the table `AccountGroup` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "AccountGroup_id_companyId_key" ON "AccountGroup"("id", "companyId");
