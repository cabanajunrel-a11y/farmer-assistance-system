import { Test, TestingModule } from '@nestjs/testing';

import { AssistanceProgramsController } from './assistance-programs.controller.js';
import { AssistanceProgramsService } from './assistance-programs.service.js';
import { AuthorizationPoliciesService } from '../authorization-policies/authorization-policies.service.js';

describe('AssistanceProgramsController', () => {
  let controller: AssistanceProgramsController;

  const mockAssistanceProgramsService = {};
  const mockAuthorizationPoliciesService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssistanceProgramsController],
      providers: [
        {
          provide: AssistanceProgramsService,
          useValue: mockAssistanceProgramsService,
        },
        {
          provide: AuthorizationPoliciesService,
          useValue: mockAuthorizationPoliciesService,
        },
      ],
    }).compile();

    controller = module.get<AssistanceProgramsController>(
      AssistanceProgramsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});