import { Test, TestingModule } from '@nestjs/testing';

import { FarmersController } from './farmers.controller.js';
import { FarmersService } from './farmers.service.js';
import { AuthorizationPoliciesService } from '../authorization-policies/authorization-policies.service.js';

describe('FarmersController', () => {
  let controller: FarmersController;

  const mockFarmersService = {};

  const mockAuthorizationPoliciesService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FarmersController],
      providers: [
        {
          provide: FarmersService,
          useValue: mockFarmersService,
        },
        {
          provide: AuthorizationPoliciesService,
          useValue: mockAuthorizationPoliciesService,
        },
      ],
    }).compile();

    controller = module.get<FarmersController>(FarmersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});