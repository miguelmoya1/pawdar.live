import { CoreModule } from '@/core';
import { FirestoreModule } from '@/firestore';
import { UsersModule } from '@/users';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    FirestoreModule,
    CoreModule,
    UsersModule,
  ],
})
export class AppModule {}
