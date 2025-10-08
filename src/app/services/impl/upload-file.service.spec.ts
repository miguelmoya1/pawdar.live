import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Storage } from '@angular/fire/storage';
import { beforeEach, describe, expect, it } from 'vitest';
import { UploadFileServiceImpl } from './upload-file.service';
import { UPLOAD_FILE_SERVICE, type UploadFileService } from './upload-file.service.contract';

describe('UploadFileServiceImpl', () => {
  let service: UploadFileService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: Storage, useValue: {} },
        { provide: UPLOAD_FILE_SERVICE, useClass: UploadFileServiceImpl },
      ],
    });
    service = TestBed.inject(UPLOAD_FILE_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
