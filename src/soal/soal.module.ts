import { Module } from '@nestjs/common';
import { SoalController } from './soal.controller';
import { SoalService } from './soal.service';

@Module({
  controllers: [SoalController],
  providers: [SoalService],
})
export class SoalModule {}