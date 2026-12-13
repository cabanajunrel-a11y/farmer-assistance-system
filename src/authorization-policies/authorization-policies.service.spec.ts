import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { AuthorizationPoliciesService } from './authorization-policies.service.js';
import { AuthorizationPolicy } from './authorization-policy.entity.js';

describe('AuthorizationPoliciesService', () => {
  let service: AuthorizationPoliciesService;

  const mockPoliciesRepository = {
    find: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthorizationPoliciesService,
        {
          provide: getRepositoryToken(AuthorizationPolicy),
          useValue: mockPoliciesRepository,
        },
      ],
    }).compile();

    service = module.get<AuthorizationPoliciesService>(
      AuthorizationPoliciesService,
    );
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});