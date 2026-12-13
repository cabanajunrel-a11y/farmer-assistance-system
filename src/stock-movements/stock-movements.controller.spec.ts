import { Test, TestingModule } from '@nestjs/testing';

import { StockMovementsController } from './stock-movements.controller.js';
import { StockMovementsService } from './stock-movements.service.js';
import { PermissionsGuard } from '../authorization-policies/permissions/permissions.guard.js';

describe('StockMovementsController', () => {
  let controller: StockMovementsController;

  const mockStockMovementsService = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StockMovementsController],
      providers: [
        {
          provide: StockMovementsService,
          useValue: mockStockMovementsService,
        },
      ],
    })
      .overrideGuard(PermissionsGuard)
      .useValue({ canActivate: vi.fn(() => true) })
      .compile();

    controller = module.get<StockMovementsController>(
      StockMovementsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});