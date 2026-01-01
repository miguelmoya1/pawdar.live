import { GoogleGenAI } from '@google/genai';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { CreatePetDto, PetSex, PetSize, PetType } from '@pawdar/shared';

export interface GeneratedPetData {
  type: PetType;
  sex?: PetSex | null;
  size?: PetSize | null;
  color?: string | null;
  breed?: string | null;
  aiDescription: string;
  aiTags: string[];
}

const models = {
  petGenerate: 'gemma-3-4b-it',
};

@Injectable()
export class IaService {
  readonly #genAI: GoogleGenAI;

  readonly #petSchemaGenerate = {
    type: 'object',
    properties: {
      type: {
        type: 'string',
        enum: ['DOG', 'CAT', 'BIRD', 'RODENT', 'OTHER'],
      },
      sex: {
        type: 'string',
        enum: ['MALE', 'FEMALE'],
        nullable: true,
      },
      size: {
        type: 'string',
        enum: ['SMALL', 'MEDIUM', 'LARGE'],
        nullable: true,
      },
      color: { type: 'string', nullable: true },
      breed: { type: 'string', nullable: true },
      aiDescription: { type: 'string' },
      aiTags: { type: 'array', items: { type: 'string' } },
    },
    required: ['type', 'aiDescription', 'aiTags'],
  };

  readonly #promptPetImageGenerate = `You are a pet expert. Generate a description and data for the following pet image`;

  constructor(private readonly _config: ConfigService) {
    this.#genAI = new GoogleGenAI({
      apiKey: this._config.get<string>('GOOGLE_API_KEY'),
    });
  }

  public async generatePetData(createPetDto: CreatePetDto) {
    // Transform localhost URLs to Firebase emulator host when running in Docker
    let imageUrl = createPetDto.imageUrl;
    const storageEmulatorHost = this._config.get<string>(
      'FIREBASE_STORAGE_EMULATOR_HOST',
    );
    if (storageEmulatorHost && imageUrl.includes('localhost:9199')) {
      imageUrl = imageUrl.replace('localhost:9199', storageEmulatorHost);
    }

    const response = await fetch(imageUrl);
    const imageArrayBuffer = await response.arrayBuffer();
    const base64ImageData = Buffer.from(imageArrayBuffer).toString('base64');

    const result = await this.#genAI.models.generateContent({
      model: models.petGenerate,
      config: {
        responseMimeType: 'application/json',
        responseJsonSchema: this.#petSchemaGenerate,
      },
      contents: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64ImageData,
          },
        },
        { text: this.#promptPetImageGenerate },
      ],
    });

    if (!result.text) {
      return null;
    }

    return JSON.parse(result.text) as GeneratedPetData;
  }
}
