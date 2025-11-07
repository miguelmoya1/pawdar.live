import { CoreModule } from '@/core';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PetsModule } from './pets';
import { UsersModule } from './users';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    CoreModule,
    UsersModule,
    PetsModule,
  ],
})
export class AppModule {}
