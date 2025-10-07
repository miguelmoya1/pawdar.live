import { inject, Injectable } from '@angular/core';
import { addDoc, collection, Firestore } from '@angular/fire/firestore';
import { AUTH_SERVICE } from '../../auth';
import { CreateReportDto } from '../dto/create-report.dto';
import { mapCreateReportToFirestore } from '../mappers/report.mapper';
import { CreateReportService } from './create-report.service.contract';

@Injectable()
export class CreateReportServiceImpl implements CreateReportService {
  readonly #firestore = inject(Firestore);
  readonly #authService = inject(AUTH_SERVICE);

  async create(create: CreateReportDto) {
    const user = this.#authService.userResource.value();
    if (!user) {
      throw new Error('Must be signed in to create a report');
    }

    const reporterName = user.username ?? 'Anonymous';
    const fsData = mapCreateReportToFirestore({
      reporterId: user.uid,
      reporterName,
      reason: create.reason,
      message: create.message,
    });

    const reportCollection = collection(this.#firestore, 'reports');

    await addDoc(reportCollection, { ...fsData, petId: create.petId } as any);
  }
}
