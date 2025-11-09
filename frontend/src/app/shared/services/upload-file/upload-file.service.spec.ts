import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ANALYTICS_SERVICE } from '../analytics/analytics.service.contract';
import { UploadFileServiceImpl } from './upload-file.service';
import { UPLOAD_FILE_SERVICE, type UploadFileService } from './upload-file.service.contract';

// Mock Firebase Storage module
vi.mock('@angular/fire/storage', () => ({
  ref: vi.fn(),
  uploadBytes: vi.fn(),
  getDownloadURL: vi.fn(),
  deleteObject: vi.fn(),
  Storage: class MockStorage {},
}));

describe('UploadFileServiceImpl', () => {
  let service: UploadFileService;
  let mockStorage: any;
  let mockAnalytics: any;
  let mockRef: any;
  let mockUploadBytes: any;
  let mockGetDownloadURL: any;
  let mockDeleteObject: any;

  beforeEach(async () => {
    const firebaseStorage = await import('@angular/fire/storage');
    mockRef = vi.mocked(firebaseStorage.ref);
    mockUploadBytes = vi.mocked(firebaseStorage.uploadBytes);
    mockGetDownloadURL = vi.mocked(firebaseStorage.getDownloadURL);
    mockDeleteObject = vi.mocked(firebaseStorage.deleteObject);

    mockStorage = {};
    mockAnalytics = {
      error: vi.fn(),
      imageUploaded: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: firebaseStorage.Storage, useValue: mockStorage },
        { provide: ANALYTICS_SERVICE, useValue: mockAnalytics },
        { provide: UPLOAD_FILE_SERVICE, useClass: UploadFileServiceImpl },
      ],
    });
    service = TestBed.inject(UPLOAD_FILE_SERVICE);
    TestBed.flushEffects();

    // Reset mocks
    vi.clearAllMocks();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('uploadPetImage', () => {
    it('should upload a new image and return download URL', async () => {
      const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      const mockUrl = 'https://example.com/image.jpg';
      const mockStorageRef = { path: '/users/u1/pets/p1/images/test.jpg' };

      mockRef.mockReturnValue(mockStorageRef);
      mockUploadBytes.mockResolvedValue({});
      mockGetDownloadURL.mockResolvedValue(mockUrl);

      const result = await service.uploadPetImage('u1', 'p1', mockFile);

      expect(result).toBe(mockUrl);
      expect(mockUploadBytes).toHaveBeenCalledWith(mockStorageRef, mockFile);
      expect(mockGetDownloadURL).toHaveBeenCalledWith(mockStorageRef);
      expect(mockAnalytics.imageUploaded).toHaveBeenCalled();
    });

    it('should delete old image if oldImageUrl is provided', async () => {
      const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      const oldImageUrl = 'https://example.com/old-image.jpg';
      const mockUrl = 'https://example.com/new-image.jpg';
      const mockOldRef = { path: oldImageUrl };
      const mockNewRef = { path: '/users/u1/pets/p1/images/test.jpg' };

      mockRef.mockReturnValueOnce(mockOldRef).mockReturnValueOnce(mockNewRef);
      mockDeleteObject.mockResolvedValue(undefined);
      mockUploadBytes.mockResolvedValue({});
      mockGetDownloadURL.mockResolvedValue(mockUrl);

      const result = await service.uploadPetImage('u1', 'p1', mockFile, oldImageUrl);

      expect(result).toBe(mockUrl);
      expect(mockDeleteObject).toHaveBeenCalledWith(mockOldRef);
      expect(mockUploadBytes).toHaveBeenCalledWith(mockNewRef, mockFile);
    });

    it('should continue if old image deletion fails', async () => {
      const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      const oldImageUrl = 'https://example.com/old-image.jpg';
      const mockUrl = 'https://example.com/new-image.jpg';
      const mockOldRef = { path: oldImageUrl };
      const mockNewRef = { path: '/users/u1/pets/p1/images/test.jpg' };

      mockRef.mockReturnValueOnce(mockOldRef).mockReturnValueOnce(mockNewRef);
      mockDeleteObject.mockRejectedValue(new Error('Delete failed'));
      mockUploadBytes.mockResolvedValue({});
      mockGetDownloadURL.mockResolvedValue(mockUrl);

      const result = await service.uploadPetImage('u1', 'p1', mockFile, oldImageUrl);

      expect(result).toBe(mockUrl);
      expect(mockAnalytics.error).toHaveBeenCalledWith(
        'storage',
        'delete_old_image',
        expect.any(Error),
        { path: oldImageUrl },
      );
    });

    it('should throw error if upload fails', async () => {
      const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      const mockStorageRef = { path: '/users/u1/pets/p1/images/test.jpg' };
      const uploadError = new Error('Upload failed');

      mockRef.mockReturnValue(mockStorageRef);
      mockUploadBytes.mockRejectedValue(uploadError);

      await expect(service.uploadPetImage('u1', 'p1', mockFile)).rejects.toThrow('Upload failed');
      expect(mockAnalytics.error).toHaveBeenCalledWith(
        'storage',
        'upload_bytes',
        uploadError,
        expect.objectContaining({ path: expect.stringContaining('/users/u1/pets/p1/images/') }),
      );
    });
  });
});
