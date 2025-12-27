import { DatabaseRepository, pets, reports, users } from '@/core';
import { Injectable } from '@nestjs/common';
import {
  PaginationQuery,
  ReportResolutionStatus,
  ReportWithDetailsDto,
} from '@pawdar/shared';
import { count, desc, eq, ilike, or } from 'drizzle-orm';

@Injectable()
export class AdminRepository {
  constructor(private _db: DatabaseRepository) {}

  async getStats() {
    const [userCount] = await this._db.db
      .select({ count: count() })
      .from(users);
    const [petCount] = await this._db.db.select({ count: count() }).from(pets);
    const [reportCount] = await this._db.db
      .select({ count: count() })
      .from(reports);
    const [pendingReportCount] = await this._db.db
      .select({ count: count() })
      .from(reports)
      .where(eq(reports.resolutionStatus, 'none'));
    const [missingPetCount] = await this._db.db
      .select({ count: count() })
      .from(pets)
      .where(eq(pets.status, 'MISSING'));
    const [foundPetCount] = await this._db.db
      .select({ count: count() })
      .from(pets)
      .where(eq(pets.status, 'FOUND'));

    return {
      totalUsers: userCount.count,
      totalPets: petCount.count,
      totalReports: reportCount.count,
      pendingReports: pendingReportCount.count,
      missingPets: missingPetCount.count,
      foundPets: foundPetCount.count,
    };
  }

  async findReports(query: PaginationQuery) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const offset = (page - 1) * limit;

    const whereConditions = query.search
      ? or(
          ilike(reports.message, `%${query.search}%`),
          ilike(reports.reason, `%${query.search}%`),
        )
      : undefined;

    const [totalResult] = await this._db.db
      .select({ count: count() })
      .from(reports)
      .where(whereConditions);

    const data = await this._db.db.query.reports.findMany({
      where: whereConditions,
      with: {
        pet: {
          columns: {
            id: true,
            name: true,
            imagesUrl: true,
            status: true,
            ownerId: true,
          },
        },
        reporter: {
          columns: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
      orderBy: [desc(reports.createdAt)],
      limit,
      offset,
    });

    return {
      data: data as unknown as ReportWithDetailsDto[],
      meta: {
        page,
        limit,
        total: totalResult.count,
        totalPages: Math.ceil(totalResult.count / limit),
      },
    };
  }

  async findReportById(id: string) {
    const result = await this._db.db.query.reports.findFirst({
      where: eq(reports.id, id),
      with: {
        pet: {
          columns: {
            id: true,
            name: true,
            imagesUrl: true,
            status: true,
            ownerId: true,
          },
        },
        reporter: {
          columns: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
    });
    return result as unknown as ReportWithDetailsDto | undefined;
  }

  async updateReportResolution(
    id: string,
    status: ReportResolutionStatus,
    note?: string,
  ) {
    const [updated] = await this._db.db
      .update(reports)
      .set({
        resolutionStatus: status,
        resolutionNote: note,
      })
      .where(eq(reports.id, id))
      .returning();
    return updated;
  }

  async findUsers(query: PaginationQuery) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const offset = (page - 1) * limit;

    const whereConditions = query.search
      ? or(
          ilike(users.name, `%${query.search}%`),
          ilike(users.email, `%${query.search}%`),
        )
      : undefined;

    const [totalResult] = await this._db.db
      .select({ count: count() })
      .from(users)
      .where(whereConditions);

    const data = await this._db.db
      .select()
      .from(users)
      .where(whereConditions)
      .orderBy(desc(users.createdAt))
      .limit(limit)
      .offset(offset);

    return {
      data,
      meta: {
        page,
        limit,
        total: totalResult.count,
        totalPages: Math.ceil(totalResult.count / limit),
      },
    };
  }

  async findPets(query: PaginationQuery) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const offset = (page - 1) * limit;

    const whereConditions = query.search
      ? or(
          ilike(pets.name, `%${query.search}%`),
          ilike(pets.breed, `%${query.search}%`),
        )
      : undefined;

    const [totalResult] = await this._db.db
      .select({ count: count() })
      .from(pets)
      .where(whereConditions);

    const data = await this._db.db.query.pets.findMany({
      where: whereConditions,
      with: {
        owner: {
          columns: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: [desc(pets.createdAt)],
      limit,
      offset,
    });

    return {
      data,
      meta: {
        page,
        limit,
        total: totalResult.count,
        totalPages: Math.ceil(totalResult.count / limit),
      },
    };
  }
}
