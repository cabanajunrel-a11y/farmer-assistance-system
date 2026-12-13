import { Test, TestingModule } from '@nestjs/testing';

import { BarangaysController } from './barangays.controller.js';
import { BarangaysService } from './barangays.service.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';

describe('BarangaysController', () => {
  let controller: BarangaysController;

  const mockBarangaysService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BarangaysController],
      providers: [
        {
          provide: BarangaysService,
          useValue: mockBarangaysService,
        },
      ],
    })
      .overrideGuard(PermissionsGuard)
      .useValue({ canActivate: vi.fn(() => true) })
      .compile();

    controller = module.get<BarangaysController>(BarangaysController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});