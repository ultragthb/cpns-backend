import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SoalService {
  constructor(private prisma: PrismaService) {}

  async getAllSoal() {
    return this.prisma.question.findMany();
  }

  async getSoalByKategori(kategori: string) {
    return this.prisma.question.findMany({
      where: { kategori: kategori },
    });
  }

  async getRandomSoal(limit: number = 10) {
    const questions = await this.prisma.$queryRaw`
      SELECT * FROM "Question" 
      ORDER BY RANDOM() 
      LIMIT ${limit}
    `;
    return questions;
  }
} 