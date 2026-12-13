import { Test, TestingModule } from '@nestjs/testing';

import { AuthorizationPoliciesController } from './authorization-policies.controller.js';
import { AuthorizationPoliciesService } from './authorization-policies.service.js';

describe('AuthorizationPoliciesController', () => {
  let controller: AuthorizationPoliciesController;

  const mockAuthorizationPoliciesService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthorizationPoliciesController],
      providers: [
        {
          provide: AuthorizationPoliciesService,
          useValue: mockAuthorizationPoliciesService,
        },
      ],
    }).compile();

    controller = module.get<AuthorizationPoliciesController>(
      AuthorizationPoliciesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});