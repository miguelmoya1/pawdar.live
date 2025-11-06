import { Module } from '@nestjs/common';
import { AuthGuard } from './guards/auth.guard';
import { firebaseProvider } from './providers/firebase.provider';
import { FirebaseRepository } from './repositories/firebase.repository';

@Module({
  providers: [AuthGuard, firebaseProvider, FirebaseRepository],
  exports: [AuthGuard],
})
export class CoreModule {}
