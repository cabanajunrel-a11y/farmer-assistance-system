
import { Test, TestingModule } from '@nestjs/testing';

import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';
import { AuthorizationPoliciesService } from '../authorization-policies/authorization-policies.service.js';

describe('UsersController', () => {
  let controller: UsersController;

  const mockUsersService = {
    create: vi.fn(),
    findAll: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  const mockAuthorizationPoliciesService = {
    findAll: vi.fn(),
    findOne: vi.fn(),
    hasPermission: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: AuthorizationPoliciesService,
          useValue: mockAuthorizationPoliciesService,
        },
        PermissionsGuard,
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
