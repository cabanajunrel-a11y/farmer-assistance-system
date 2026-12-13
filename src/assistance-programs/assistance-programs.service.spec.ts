import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { AssistanceProgramsService } from './assistance-programs.service.js';
import { AssistanceProgram } from './assistance-program.entity.js';
import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

describe('AssistanceProgramsService', () => {
  let service: AssistanceProgramsService;

  const mockAssistanceProgramsRepository = {
    find: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
    remove: vi.fn(),
  };

  const mockAuditLogsService = {
    create: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AssistanceProgramsService,
        {
          provide: getRepositoryToken(AssistanceProgram),
          useValue: mockAssistanceProgramsRepository,
        },
        {
          provide: AuditLogsService,
          useValue: mockAuditLogsService,
        },
      ],
    }).compile();

    service = module.get<AssistanceProgramsService>(
      AssistanceProgramsService,
    );
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});