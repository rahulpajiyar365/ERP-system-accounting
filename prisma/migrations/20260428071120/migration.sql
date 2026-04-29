-- CreateTable
CREATE TABLE "AccountSubGroup" (
    "id" TEXT NOT NULL,
    "subGroupName" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "accountGroupId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AccountSubGroup_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AccountSubGroup_companyId_idx" ON "AccountSubGroup"("companyId");

-- CreateIndex
CREATE INDEX "AccountSubGroup_accountGroupId_idx" ON "AccountSubGroup"("accountGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "AccountSubGroup_companyId_code_key" ON "AccountSubGroup"("companyId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "AccountSubGroup_companyId_subGroupName_key" ON "AccountSubGroup"("companyId", "subGroupName");

-- CreateIndex
CREATE UNIQUE INDEX "AccountSubGroup_id_companyId_key" ON "AccountSubGroup"("id", "companyId");

-- AddForeignKey
ALTER TABLE "AccountSubGroup" ADD CONSTRAINT "AccountSubGroup_accountGroupId_fkey" FOREIGN KEY ("accountGroupId") REFERENCES "AccountGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AccountSubGroup" ADD CONSTRAINT "AccountSubGroup_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;
