import { DatabaseRepository, NewReport, Report, pets, reports } from '@/core';
import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';

type ReportWithReporter = Report & {
  reporter: {
    id: string;
    name: string;
    image: string | null;
  };
};

@Injectable()
export class ReportsRepository {
  constructor(private _db: DatabaseRepository) {}

  public async create(data: Partial<NewReport>) {
    const result = await this._db.db
      .insert(reports)
      .values(data as NewReport)
      .returning()
      .then((res) => res[0]);

    return this.findById(result.id) as Promise<ReportWithReporter>;
  }

  public async findById(reportId: string) {
    const result = await this._db.db.query.reports.findFirst({
      where: eq(reports.id, reportId),
      with: {
        reporter: {
          columns: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });
    return result as ReportWithReporter | undefined;
  }

  public async getPetOwnerId(petId: string) {
    const pet = await this._db.db.query.pets.findFirst({
      where: eq(pets.id, petId),
      columns: {
        ownerId: true,
      },
    });
    return pet?.ownerId;
  }
}
