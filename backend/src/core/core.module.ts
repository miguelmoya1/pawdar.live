import { Global, Module } from '@nestjs/common';
import { firebaseProvider } from './providers/firebase.provider';
import { FirebaseRepository } from './repositories/firebase.repository';
import { PrismaRepository } from './repositories/prisma.repository';

@Global()
@Module({
  providers: [firebaseProvider, FirebaseRepository, PrismaRepository],
  exports: [FirebaseRepository, PrismaRepository, PrismaRepository],
})
export class CoreModule {}
