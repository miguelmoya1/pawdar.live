import { apiEndpoints } from '@/api';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ReportDto } from '@pawdar/shared';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { REPORTS_API } from './reports-api';

describe('ReportsApi', () => {
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should create a report', async () => {
    const api = TestBed.inject(REPORTS_API);
    const mockReport = { id: '1', petId: 'pet123', reason: 'SPAM' } as ReportDto;
    const createDto = { petId: 'pet123', reason: 'SPAM', message: 'This is spam' };

    const promise = api.create(createDto as never);

    const req = httpMock.expectOne(apiEndpoints.reports.create);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(createDto);
    req.flush(mockReport);

    expect(await promise).toEqual(mockReport);
  });
});
