import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { FeedbackService } from './feedback.service.js';
import { Feedback } from './feedback.entity.js';
import { AssistanceRequest } from '../assistance-requests/assistance-request.entity.js';
import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

describe('FeedbackService', () => {
  let service: FeedbackService;

  const mockFeedbackRepository = {
    find: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
    remove: vi.fn(),
  };

  const mockAssistanceRequestRepository = {
    find: vi.fn(),
    findOne: vi.fn(),
  };

  const mockAuditLogsService = {
    create: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeedbackService,
        {
          provide: getRepositoryToken(Feedback),
          useValue: mockFeedbackRepository,
        },
        {
          provide: getRepositoryToken(AssistanceRequest),
          useValue: mockAssistanceRequestRepository,
        },
        {
          provide: AuditLogsService,
          useValue: mockAuditLogsService,
        },
      ],
    }).compile();

    service = module.get<FeedbackService>(FeedbackService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});