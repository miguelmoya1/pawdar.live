import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AdminModule } from './admin';
import { CoreModule } from './core';
import { NotificationsModule } from './notifications/notifications.module';
import { PetsModule } from './pets/pets.module';
import { ReportsModule } from './reports/reports.module';
import { SightingsModule } from './sightings/sightings.module';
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
