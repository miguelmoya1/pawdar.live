import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CoreModule } from './core';
import { PetsModule } from './pets/pets.module';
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
