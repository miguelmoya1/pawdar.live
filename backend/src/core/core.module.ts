import { Global, Module } from '@nestjs/common';
import { firebaseProvider } from './providers/firebase.provider';
import { FirebaseRepository } from './repositories/firebase.repository';
import { PrismaRepository } from './repositories/prisma.repository';
import { IaService } from './services/ia/ia.service';

@Global()
@Module({
  providers: [
    firebaseProvider,
    FirebaseRepository,
    PrismaRepository,
    IaService,
  ],
  exports: [FirebaseRepository, PrismaRepository, PrismaRepository, IaService],
})
export class CoreModule {}
