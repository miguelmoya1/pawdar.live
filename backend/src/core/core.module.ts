import { Global, Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { firebaseProvider } from './providers/firebase.provider';
import { DatabaseRepository } from './repositories/database.repository';
import { FirebaseRepository } from './repositories/firebase.repository';
import { IaService } from './services/ia/ia.service';

@Global()
@Module({
  imports: [DatabaseModule],
  providers: [
    firebaseProvider,
    FirebaseRepository,
    DatabaseRepository,
    IaService,
  ],
  exports: [FirebaseRepository, DatabaseRepository, IaService],
})
export class CoreModule {}
