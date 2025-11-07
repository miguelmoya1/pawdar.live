import { Test, TestingModule } from '@nestjs/testing';
import { PetMapper } from './pet.mapper';

describe('PetMapper', () => {
  let service: PetMapper;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PetMapper],
    }).compile();

    service = module.get<PetMapper>(PetMapper);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
