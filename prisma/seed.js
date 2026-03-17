// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ========== IMPORT SEMUA DATA SOAL ==========
// TWK
const twkPancasila = require('./seeds/twk/01-pancasila');
const twkUUD = require('./seeds/twk/02-uud');
const twkSejarah = require('./seeds/twk/03-sejarah');
const twkNKRI = require('./seeds/twk/04-nkri');
const twkBahasa = require('./seeds/twk/05-bahasa');

// TIU
const tiuSinonim = require('./seeds/tiu/01-sinonim');
const tiuAntonim = require('./seeds/tiu/02-antonim');
const tiuAnalogi = require('./seeds/tiu/03-analogi');
const tiuDeret = require('./seeds/tiu/04-deret');
const tiuAritmatika = require('./seeds/tiu/05-aritmatika');
const tiuSilogisme = require('./seeds/tiu/06-silogisme');

// TKP
const tkpIntegritas = require('./seeds/tkp/01-integritas');
const tkpPelayanan = require('./seeds/tkp/02-pelayanan');
const tkpKerjasama = require('./seeds/tkp/03-kerjasama');
const tkpProfesional = require('./seeds/tkp/04-profesional');
const tkpKepemimpinan = require('./seeds/tkp/05-kepemimpinan');

async function insertData(kategori, subKategori, dataArray) {
  let success = 0;
  let failed = 0;
  
  console.log(`  📝 Insert ${subKategori}...`);
  
  for (const soal of dataArray) {
    try {
      await prisma.question.create({
        data: {
          kategori,
          subKategori,
          ...soal
        }
      });
      success++;
    } catch (e) {
      if (e.code === 'P2002') {
        failed++;
        // console.log(`    ⚠️  Duplikat: ${soal.soal.substring(0, 50)}...`);
      } else {
        console.log(`    ❌ Error lain: ${e.message}`);
        throw e;
      }
    }
  }
  
  console.log(`    ✅ Berhasil: ${success}, ⚠️  Duplikat: ${failed}`);
  return success;
}

async function seedAll() {
  console.log('========================================');
  console.log('🌱  SEEDING DATABASE CPNS (MODE SAFE)');
  console.log('========================================\n');

  // Hapus data lama dengan urutan yang benar
  console.log('🗑️  Menghapus data lama...');
  try {
    await prisma.$executeRaw`TRUNCATE TABLE "ExamAnswer" RESTART IDENTITY CASCADE;`;
  } catch (e) {}
  try {
    await prisma.$executeRaw`TRUNCATE TABLE "ExamHistory" RESTART IDENTITY CASCADE;`;
  } catch (e) {}
  try {
    await prisma.$executeRaw`TRUNCATE TABLE "Bookmark" RESTART IDENTITY CASCADE;`;
  } catch (e) {}
  try {
    await prisma.$executeRaw`TRUNCATE TABLE "Progress" RESTART IDENTITY CASCADE;`;
  } catch (e) {}
  try {
    await prisma.$executeRaw`TRUNCATE TABLE "Question" RESTART IDENTITY CASCADE;`;
  } catch (e) {}
  try {
    await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE;`;
  } catch (e) {}
  console.log('✅ Data lama dihapus\n');

  let total = 0;

  // TWK
  console.log('🌱 Seeding TWK...');
  total += await insertData('TWK', 'Pancasila', twkPancasila);
  total += await insertData('TWK', 'UUD 1945', twkUUD);
  total += await insertData('TWK', 'Sejarah', twkSejarah);
  total += await insertData('TWK', 'NKRI', twkNKRI);
  total += await insertData('TWK', 'Bahasa Indonesia', twkBahasa);
  console.log(`  📊 Total TWK: ${total}\n`);

  // TIU
  console.log('🌱 Seeding TIU...');
  total += await insertData('TIU', 'Sinonim', tiuSinonim);
  total += await insertData('TIU', 'Antonim', tiuAntonim);
  total += await insertData('TIU', 'Analogi', tiuAnalogi);
  total += await insertData('TIU', 'Deret Angka', tiuDeret);
  total += await insertData('TIU', 'Aritmatika', tiuAritmatika);
  total += await insertData('TIU', 'Silogisme', tiuSilogisme);
  console.log(`  📊 Total TIU: ${total}\n`);

  // TKP
  console.log('🌱 Seeding TKP...');
  total += await insertData('TKP', 'Integritas', tkpIntegritas);
  total += await insertData('TKP', 'Pelayanan Publik', tkpPelayanan);
  total += await insertData('TKP', 'Kerjasama', tkpKerjasama);
  total += await insertData('TKP', 'Profesionalisme', tkpProfesional);
  total += await insertData('TKP', 'Kepemimpinan', tkpKepemimpinan);
  console.log(`  📊 Total TKP: ${total}\n`);

  // Buat user admin
  try {
    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.create({
      data: {
        email: 'admin@cpns.com',
        password: hashedPassword,
        name: 'Administrator',
        role: 'ADMIN'
      }
    });
    console.log('👤 User admin default dibuat (admin@cpns.com / admin123)\n');
  } catch (e) {
    console.log('  ⚠️  User admin mungkin sudah ada\n');
  }

  console.log('========================================');
  console.log('✅  SEEDING SELESAI!');
  console.log('========================================');
  console.log(`📊  TOTAL SOAL: ${total}`);
  console.log('========================================');
}

seedAll()
  .catch((e) => {
    console.error('❌ Seeding gagal:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });