-- CreateEnum
CREATE TYPE "MedicalCondition" AS ENUM ('good', 'okay', 'unwell');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "timezone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DailySnapshot" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "snapshotDate" DATE NOT NULL,
    "moodScore" INTEGER NOT NULL,
    "stressLevel" INTEGER NOT NULL,
    "workOutputPct" INTEGER NOT NULL,
    "interpersonalQuality" INTEGER NOT NULL,
    "socialTimeMin" INTEGER NOT NULL,
    "medicalCondition" "MedicalCondition" NOT NULL,
    "symptoms" TEXT,
    "medicationTaken" BOOLEAN NOT NULL,

    CONSTRAINT "DailySnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HealthData" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "dataDate" DATE NOT NULL,
    "sleepDurationHrs" DOUBLE PRECISION NOT NULL,
    "sleepQualityScore" INTEGER NOT NULL,
    "steps" INTEGER NOT NULL,
    "exerciseMin" INTEGER NOT NULL,
    "avgHeartRate" INTEGER,
    "hrv" DOUBLE PRECISION,
    "source" TEXT,

    CONSTRAINT "HealthData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CalendarData" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "dataDate" DATE NOT NULL,
    "meetingCount" INTEGER NOT NULL,
    "meetingDurationMin" INTEGER NOT NULL,
    "freeBlocksMin" INTEGER NOT NULL,

    CONSTRAINT "CalendarData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FinancialData" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "dataDate" DATE NOT NULL,
    "dailySpend" DOUBLE PRECISION NOT NULL,
    "budgetLimit" DOUBLE PRECISION,
    "topCategory" TEXT,
    "budgetUsagePct" DOUBLE PRECISION,

    CONSTRAINT "FinancialData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DeviceData" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "dataDate" DATE NOT NULL,
    "screenTimeMin" INTEGER NOT NULL,
    "appBreakdown" JSONB NOT NULL,

    CONSTRAINT "DeviceData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LifeScore" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "scoreDate" DATE NOT NULL,
    "physicalScore" DOUBLE PRECISION NOT NULL,
    "mentalScore" DOUBLE PRECISION NOT NULL,
    "productivityScore" DOUBLE PRECISION NOT NULL,
    "financialScore" DOUBLE PRECISION NOT NULL,
    "bottlenecks" JSONB NOT NULL,
    "recommendations" JSONB NOT NULL,

    CONSTRAINT "LifeScore_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "DailySnapshot_userId_snapshotDate_key" ON "DailySnapshot"("userId", "snapshotDate");

-- CreateIndex
CREATE UNIQUE INDEX "HealthData_userId_dataDate_key" ON "HealthData"("userId", "dataDate");

-- CreateIndex
CREATE UNIQUE INDEX "CalendarData_userId_dataDate_key" ON "CalendarData"("userId", "dataDate");

-- CreateIndex
CREATE UNIQUE INDEX "FinancialData_userId_dataDate_key" ON "FinancialData"("userId", "dataDate");

-- CreateIndex
CREATE UNIQUE INDEX "DeviceData_userId_dataDate_key" ON "DeviceData"("userId", "dataDate");

-- CreateIndex
CREATE UNIQUE INDEX "LifeScore_userId_scoreDate_key" ON "LifeScore"("userId", "scoreDate");

-- AddForeignKey
ALTER TABLE "DailySnapshot" ADD CONSTRAINT "DailySnapshot_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HealthData" ADD CONSTRAINT "HealthData_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarData" ADD CONSTRAINT "CalendarData_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FinancialData" ADD CONSTRAINT "FinancialData_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DeviceData" ADD CONSTRAINT "DeviceData_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LifeScore" ADD CONSTRAINT "LifeScore_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
