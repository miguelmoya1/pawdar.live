import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ANALYTICS_SERVICE, UPLOAD_FILE_SERVICE } from '../../../../services';
import { AUTH_SERVICE } from '../../../auth';
import { CREATE_PET_SERVICE } from './create-pet.service.contract';

describe('CreatePetServiceImpl (token: CREATE_PET_SERVICE)', () => {
  let service: any;
  const uploadFileService = { uploadPetImage: vi.fn(async () => 'image-url') };
  const analytics = {
    petCreated: vi.fn(),
    imageUploaded: vi.fn(),
    error: vi.fn(),
  };
  const auth = {
    userResource: { value: () => ({ uid: 'user1' }) },
  };

  beforeEach(() => {
    uploadFileService.uploadPetImage.mockClear();

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: Firestore, useValue: {} },
        { provide: AUTH_SERVICE, useValue: auth },
        { provide: UPLOAD_FILE_SERVICE, useValue: uploadFileService },
        { provide: ANALYTICS_SERVICE, useValue: analytics },
      ],
    });
    service = TestBed.inject(CREATE_PET_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
    expect(typeof service.create).toBe('function');
  });

  it('should throw when creating without authenticated user', async () => {
    // Simula usuario desconectado
    (auth.userResource as any).value = () => null;
    await expect(service.create({ name: 'NoAuth' } as any)).rejects.toThrowError(
      'Cannot create pet without authenticated user',
    );
  });
});
