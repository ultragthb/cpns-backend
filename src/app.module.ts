import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { SoalModule } from './soal/soal.module';  // Pastikan hanya 1 baris ini

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    SoalModule,
  ],
})
export class AppModule {}