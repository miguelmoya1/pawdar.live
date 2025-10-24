import { UploadFileService } from './upload-file.service.contract';

export const UPLOAD_FILE_SERVICE_MOCK: UploadFileService = {
  uploadPetImage: () => Promise.resolve('https://example.com/mock-image.jpg'),
};
