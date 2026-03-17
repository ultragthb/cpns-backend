// prisma/seeds/index.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ========== IMPORT SEMUA DATA SOAL ==========
// TWK
const twkPancasila = require('./twk/01-pancasila');
const twkUUD = require('./twk/02-uud');
const twkSejarah = require('./twk/03-sejarah');
const twkNKRI = require('./twk/04-nkri');
const twkBahasa = require('./twk/05-bahasa');

// TIU
const tiuSinonim = require('./tiu/01-sinonim');
const tiuAntonim = require('./tiu/02-antonim');
const tiuAnalogi = require('./tiu/03-analogi');
const tiuDeret = require('./tiu/04-deret');
const tiuAritmatika = require('./tiu/05-aritmatika');
const tiuSilogisme = require('./tiu/06-silogisme');

// TKP
const tkpIntegritas = require('./tkp/01-integritas');
const tkpPelayanan = require('./tkp/02-pelayanan');
const tkpKerjasama = require('./tkp/03-kerjasama');
const tkpProfesional = require('./tkp/04-profesional');
const tkpKepemimpinan = require('./tkp/05-kepemimpinan');

// ========== FUNGSI SEEDING PER KATEGORI ==========
async function seedTWK() {
  console.log('🌱 Seeding TWK...');
  let total = 0;
  
  // Pancasila
  for (const soal of twkPancasila) {
    await prisma.question.create({
      data: {
        kategori: 'TWK',
        subKategori: 'Pancasila',
        ...soal
      }
    });
  }
  total += twkPancasila.length;
  console.log(`  ✅ Pancasila: ${twkPancasila.length} soal`);

  // UUD 1945
  for (const soal of twkUUD) {
    await prisma.question.create({
      data: {
        kategori: 'TWK',
        subKategori: 'UUD 1945',
        ...soal
      }
    });
  }
  total += twkUUD.length;
  console.log(`  ✅ UUD 1945: ${twkUUD.length} soal`);

  // Sejarah
  for (const soal of twkSejarah) {
    await prisma.question.create({
      data: {
        kategori: 'TWK',
        subKategori: 'Sejarah',
        ...soal
      }
    });
  }
  total += twkSejarah.length;
  console.log(`  ✅ Sejarah: ${twkSejarah.length} soal`);

  // NKRI
  for (const soal of twkNKRI) {
    await prisma.question.create({
      data: {
        kategori: 'TWK',
        subKategori: 'NKRI',
        ...soal
      }
    });
  }
  total += twkNKRI.length;
  console.log(`  ✅ NKRI: ${twkNKRI.length} soal`);

  // Bahasa Indonesia
  for (const soal of twkBahasa) {
    await prisma.question.create({
      data: {
        kategori: 'TWK',
        subKategori: 'Bahasa Indonesia',
        ...soal
      }
    });
  }
  total += twkBahasa.length;
  console.log(`  ✅ Bahasa Indonesia: ${twkBahasa.length} soal`);

  console.log(`  📊 Total TWK: ${total} soal\n`);
  return total;
}

async function seedTIU() {
  console.log('🌱 Seeding TIU...');
  let total = 0;

  // Sinonim
  for (const soal of tiuSinonim) {
    await prisma.question.create({
      data: {
        kategori: 'TIU',
        subKategori: 'Sinonim',
        ...soal
      }
    });
  }
  total += tiuSinonim.length;
  console.log(`  ✅ Sinonim: ${tiuSinonim.length} soal`);

  // Antonim
  for (const soal of tiuAntonim) {
    await prisma.question.create({
      data: {
        kategori: 'TIU',
        subKategori: 'Antonim',
        ...soal
      }
    });
  }
  total += tiuAntonim.length;
  console.log(`  ✅ Antonim: ${tiuAntonim.length} soal`);

  // Analogi
  for (const soal of tiuAnalogi) {
    await prisma.question.create({
      data: {
        kategori: 'TIU',
        subKategori: 'Analogi',
        ...soal
      }
    });
  }
  total += tiuAnalogi.length;
  console.log(`  ✅ Analogi: ${tiuAnalogi.length} soal`);

  // Deret Angka
  for (const soal of tiuDeret) {
    await prisma.question.create({
      data: {
        kategori: 'TIU',
        subKategori: 'Deret Angka',
        ...soal
      }
    });
  }
  total += tiuDeret.length;
  console.log(`  ✅ Deret Angka: ${tiuDeret.length} soal`);

  // Aritmatika
  for (const soal of tiuAritmatika) {
    await prisma.question.create({
      data: {
        kategori: 'TIU',
        subKategori: 'Aritmatika',
        ...soal
      }
    });
  }
  total += tiuAritmatika.length;
  console.log(`  ✅ Aritmatika: ${tiuAritmatika.length} soal`);

  // Silogisme
  for (const soal of tiuSilogisme) {
    await prisma.question.create({
      data: {
        kategori: 'TIU',
        subKategori: 'Silogisme',
        ...soal
      }
    });
  }
  total += tiuSilogisme.length;
  console.log(`  ✅ Silogisme: ${tiuSilogisme.length} soal`);

  console.log(`  📊 Total TIU: ${total} soal\n`);
  return total;
}

async function seedTKP() {
  console.log('🌱 Seeding TKP...');
  let total = 0;

  // Integritas
  for (const soal of tkpIntegritas) {
    await prisma.question.create({
      data: {
        kategori: 'TKP',
        subKategori: 'Integritas',
        ...soal
      }
    });
  }
  total += tkpIntegritas.length;
  console.log(`  ✅ Integritas: ${tkpIntegritas.length} soal`);

  // Pelayanan Publik
  for (const soal of tkpPelayanan) {
    await prisma.question.create({
      data: {
        kategori: 'TKP',
        subKategori: 'Pelayanan Publik',
        ...soal
      }
    });
  }
  total += tkpPelayanan.length;
  console.log(`  ✅ Pelayanan Publik: ${tkpPelayanan.length} soal`);

  // Kerjasama
  for (const soal of tkpKerjasama) {
    await prisma.question.create({
      data: {
        kategori: 'TKP',
        subKategori: 'Kerjasama',
        ...soal
      }
    });
  }
  total += tkpKerjasama.length;
  console.log(`  ✅ Kerjasama: ${tkpKerjasama.length} soal`);

  // Profesionalisme
  for (const soal of tkpProfesional) {
    await prisma.question.create({
      data: {
        kategori: 'TKP',
        subKategori: 'Profesionalisme',
        ...soal
      }
    });
  }
  total += tkpProfesional.length;
  console.log(`  ✅ Profesionalisme: ${tkpProfesional.length} soal`);

  // Kepemimpinan
  for (const soal of tkpKepemimpinan) {
    await prisma.question.create({
      data: {
        kategori: 'TKP',
        subKategori: 'Kepemimpinan',
        ...soal
      }
    });
  }
  total += tkpKepemimpinan.length;
  console.log(`  ✅ Kepemimpinan: ${tkpKepemimpinan.length} soal`);

  console.log(`  📊 Total TKP: ${total} soal\n`);
  return total;
}

// ========== FUNGSI UTAMA ==========
async function seedAll() {
  console.log('========================================');
  console.log('🌱  SEEDING DATABASE CPNS DIMULAI');
  console.log('========================================\n');

  try {
    // Hapus data lama dengan urutan yang benar (child tables dulu)
    console.log('🗑️  Menghapus data lama...');
    
    // Cek apakah tabel-tabel sudah ada sebelum menghapus
    try {
      await prisma.$executeRaw`TRUNCATE TABLE "ExamAnswer" RESTART IDENTITY CASCADE;`;
    } catch (e) {
      console.log('  ⚠️  Tabel ExamAnswer belum ada, melanjutkan...');
    }
    
    try {
      await prisma.$executeRaw`TRUNCATE TABLE "ExamHistory" RESTART IDENTITY CASCADE;`;
    } catch (e) {
      console.log('  ⚠️  Tabel ExamHistory belum ada, melanjutkan...');
    }
    
    try {
      await prisma.$executeRaw`TRUNCATE TABLE "Bookmark" RESTART IDENTITY CASCADE;`;
    } catch (e) {
      console.log('  ⚠️  Tabel Bookmark belum ada, melanjutkan...');
    }
    
    try {
      await prisma.$executeRaw`TRUNCATE TABLE "Progress" RESTART IDENTITY CASCADE;`;
    } catch (e) {
      console.log('  ⚠️  Tabel Progress belum ada, melanjutkan...');
    }
    
    try {
      await prisma.$executeRaw`TRUNCATE TABLE "Question" RESTART IDENTITY CASCADE;`;
    } catch (e) {
      console.log('  ⚠️  Tabel Question belum ada, melanjutkan...');
    }
    
    try {
      await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE;`;
    } catch (e) {
      console.log('  ⚠️  Tabel User belum ada, melanjutkan...');
    }
    
    console.log('✅ Data lama dihapus (jika ada)\n');

    // Seed semua kategori
    const totalTWK = await seedTWK();
    const totalTIU = await seedTIU();
    const totalTKP = await seedTKP();

    const grandTotal = totalTWK + totalTIU + totalTKP;

    // Buat user admin default (opsional)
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
      console.log('  ⚠️  User admin mungkin sudah ada, melanjutkan...');
    }

    // Tampilkan ringkasan
    console.log('========================================');
    console.log('✅  SEEDING SELESAI!');
    console.log('========================================');
    console.log('📊  RINGKASAN DATABASE:');
    console.log('----------------------------------------');
    console.log(`   TWK: ${totalTWK} soal`);
    console.log(`   TIU: ${totalTIU} soal`);
    console.log(`   TKP: ${totalTKP} soal`);
    console.log('----------------------------------------');
    console.log(`   📈 TOTAL: ${grandTotal} SOAL`);
    console.log('========================================\n');
    
    // Verifikasi
    const count = await prisma.question.count();
    console.log(`🔍 Verifikasi: ${count} soal terverifikasi di database.`);

  } catch (error) {
    console.error('\n❌ ERROR SAAT SEEDING:');
    console.error(error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Jalankan seeding
if (require.main === module) {
  seedAll()
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}

module.exports = seedAll;