import { GoogleGenAI } from '@google/genai';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreatePetDto, PetDtoSchema } from '@pawdar/shared';
import z from 'zod';

@Injectable()
export class IaService {
  readonly #genAI: GoogleGenAI;
  readonly #petSchemaGenerate = PetDtoSchema.pick({
    type: true,
    sex: true,
    size: true,
    color: true,
    breed: true,
    description: true,
  });
  readonly #promptPetImageGenerate = `You are a pet expert. Generate a description and data for the following pet image`;

  constructor(private readonly _config: ConfigService) {
    this.#genAI = new GoogleGenAI({
      apiKey: this._config.get<string>('GOOGLE_API_KEY'),
    });
  }

  public async generatePetData(createPetDto: CreatePetDto) {
    const response = await fetch(createPetDto.imageUrl as string);
    const imageArrayBuffer = await response.arrayBuffer();
    const base64ImageData = Buffer.from(imageArrayBuffer).toString('base64');

    const result = await this.#genAI.models.generateContent({
      model: 'gemini-2.0-flash-lite',
      config: {
        responseMimeType: 'application/json',
        responseJsonSchema: z.toJSONSchema(this.#petSchemaGenerate),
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

    console.log(result.text);

    if (!result.text) {
      return null;
    }

    return this.#petSchemaGenerate.parse(JSON.parse(result.text));
  }
}
