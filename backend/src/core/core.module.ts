import { Module } from '@nestjs/common';
import { firebaseProvider } from './providers/firebase.provider';
import { FirebaseRepository } from './repositories/firebase.repository';

@Module({
  providers: [firebaseProvider, FirebaseRepository],
})
export class CoreModule {}
