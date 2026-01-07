import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AdminModule } from './admin';
import { CoreModule } from './core';
import { NotificationsModule } from './notifications';
import { PetsModule } from './pets';
import { ReportsModule } from './reports';
import { SightingsModule } from './sightings';
import { UsersModule } from './users';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    CoreModule,
    UsersModule,
    AdminModule,
    PetsModule,
    ReportsModule,
    SightingsModule,
    NotificationsModule,
  ],
})
export class AppModule {}
