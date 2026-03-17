-- CreateTable
CREATE TABLE "Question" (
    "id" SERIAL NOT NULL,
    "kategori" TEXT NOT NULL,
    "subKategori" TEXT NOT NULL,
    "soal" TEXT NOT NULL,
    "pilihanA" TEXT NOT NULL,
    "pilihanB" TEXT NOT NULL,
    "pilihanC" TEXT NOT NULL,
    "pilihanD" TEXT NOT NULL,
    "pilihanE" TEXT,
    "jawaban" TEXT NOT NULL,
    "pembahasan" TEXT NOT NULL,
    "tingkat" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Question_pkey" PRIMARY KEY ("id")
);
