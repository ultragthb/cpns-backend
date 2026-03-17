import { Controller, Get, Param, Query } from '@nestjs/common';
import { SoalService } from './soal.service';

@Controller('api/soal')
export class SoalController {
  constructor(private readonly soalService: SoalService) {}

  @Get()
  async getAllSoal() {
    return this.soalService.getAllSoal();
  }

  @Get('kategori/:kategori')
  async getByKategori(@Param('kategori') kategori: string) {
    return this.soalService.getSoalByKategori(kategori);
  }

  @Get('random')
  async getRandom(@Query('limit') limit: string) {
    const limitNumber = parseInt(limit) || 10;
    return this.soalService.getRandomSoal(limitNumber);
  }
}