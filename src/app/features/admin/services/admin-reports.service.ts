import { inject, Injectable, resource } from '@angular/core';
import {
  collection,
  deleteDoc,
  doc,
  Firestore,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  Timestamp,
  updateDoc,
} from '@angular/fire/firestore';
import { mapReportDocToEntity } from '../../reports';
import { type AdminReportItem } from './admin-reports.service.contract';

@Injectable()
export class AdminReportsServiceImpl implements Pick<InstanceType<any>, never> {
  readonly #firestore = inject(Firestore);

  readonly #resource = resource({
    loader: async () => {
      // Single source of truth: top-level /reports
      const reportsCol = collection(this.#firestore, 'reports');
      let snaps;
      try {
        snaps = await getDocs(
          query(reportsCol, orderBy('createdAt', 'asc'), limit(5)),
        );
      } catch {
        snaps = await getDocs(query(reportsCol, limit(5)));
      }

      const items: AdminReportItem[] = [];
      for (const docSnap of snaps.docs) {
        try {
          const report = mapReportDocToEntity(docSnap as any);
          const petRef = doc(this.#firestore, 'pets', report.petId);
          const petSnap = await getDoc(petRef);
          const pet = petSnap.data() as
            | { name: string; ownerId: string }
            | undefined;

          items.push({
            id: report.uid,
            petId: report.petId,
            petName: pet?.name ?? 'Unknown',
            petOwnerId: pet?.ownerId ?? 'unknown',
            reporterName: report.reporterName,
            reason: report.reason,
            message: report.message,
            createdAt: report.createdAt?.toDate?.() ?? new Date(0),
            resolution: report.resolution,
          });
        } catch (e) {
          console.error('Failed to process report document:', docSnap.id, e);
        }
      }

      // Ensure oldest-to-newest ordering in case indexes fallback removed ordering
      items.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
      return items;
    },
  });

  public readonly reportsResource = this.#resource.asReadonly();

  reload() {
    this.#resource.reload();
  }

  async resolveAsRemoved(item: AdminReportItem, note?: string) {
    const payload = {
      resolution: { status: 'removed', note: note ?? null },
      resolvedAt: Timestamp.now(),
      // Ensure petId is present for backend trigger (in case of legacy docs)
      petId: item.petId,
    };

    const globalRef = doc(this.#firestore, 'reports', item.id);
    await updateDoc(globalRef, payload);
    this.reload();
  }

  async dismiss(item: AdminReportItem) {
    const ref = doc(this.#firestore, 'reports', item.id);
    await deleteDoc(ref);
    this.reload();
  }
}
