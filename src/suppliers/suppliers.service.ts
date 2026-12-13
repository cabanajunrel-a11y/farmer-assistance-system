
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Supplier } from './supplier.entity.js';
import { CreateSupplierDto } from './dto/create-supplier.dto.js';
import { UpdateSupplierDto } from './dto/update-supplier.dto.js';
import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectRepository(Supplier)
    private readonly suppliersRepository: Repository<Supplier>,

    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createDto: CreateSupplierDto, userId: number) {
    const supplier = this.suppliersRepository.create(createDto);
    const savedSupplier = await this.suppliersRepository.save(supplier);

    await this.auditLogsService.record(
      userId,
      'CREATE',
      'suppliers',
      savedSupplier.id,
    );

    return savedSupplier;
  }

  async findAll() {
    return await this.suppliersRepository.find();
  }

  async findOne(id: number) {
    const supplier = await this.suppliersRepository.findOne({
      where: { id },
    });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    return supplier;
  }

  async update(
    id: number,
    updateDto: UpdateSupplierDto,
    userId: number,
  ) {
    const supplier = await this.findOne(id);

    Object.assign(supplier, updateDto);

    const updatedSupplier = await this.suppliersRepository.save(supplier);

    await this.auditLogsService.record(
      userId,
      'UPDATE',
      'suppliers',
      updatedSupplier.id,
    );

    return updatedSupplier;
  }

  async remove(id: number, userId: number) {
    const supplier = await this.findOne(id);

    await this.suppliersRepository.remove(supplier);

    await this.auditLogsService.record(
      userId,
      'DELETE',
      'suppliers',
      id,
    );

    return {
      message: 'Supplier deleted successfully',
    };
  }
}
