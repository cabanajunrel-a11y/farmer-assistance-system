import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { BarangaysService } from './barangays.service.js';
import { Barangay } from './barangay.entity.js';
import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

describe('BarangaysService', () => {
  let service: BarangaysService;

  const mockBarangaysRepository = {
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
        BarangaysService,
        {
          provide: getRepositoryToken(Barangay),
          useValue: mockBarangaysRepository,
        },
        {
          provide: AuditLogsService,
          useValue: mockAuditLogsService,
        },
      ],
    }).compile();

    service = module.get<BarangaysService>(BarangaysService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});