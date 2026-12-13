import { Test, TestingModule } from '@nestjs/testing';

import { FeedbackController } from './feedback.controller.js';
import { FeedbackService } from './feedback.service.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';

describe('FeedbackController', () => {
  let controller: FeedbackController;

  const mockFeedbackService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FeedbackController],
      providers: [
        {
          provide: FeedbackService,
          useValue: mockFeedbackService,
        },
      ],
    })
      .overrideGuard(PermissionsGuard)
      .useValue({ canActivate: vi.fn(() => true) })
      .compile();

    controller = module.get<FeedbackController>(FeedbackController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});