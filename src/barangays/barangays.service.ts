
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Barangay } from './barangay.entity.js';
import { CreateBarangayDto } from './dto/create-barangay.dto.js';
import { UpdateBarangayDto } from './dto/update-barangay.dto.js';

import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

@Injectable()
export class BarangaysService {
  constructor(
    @InjectRepository(Barangay)
    private readonly barangaysRepository: Repository<Barangay>,

    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createBarangayDto: CreateBarangayDto, userId: number) {
    const existingBarangay = await this.barangaysRepository.findOne({
      where: {
        name: createBarangayDto.name,
        municipality: createBarangayDto.municipality,
      },
    });

    if (existingBarangay) {
      throw new ConflictException('Barangay already exists in this municipality');
    }

    const barangay = this.barangaysRepository.create(createBarangayDto);
    const savedBarangay = await this.barangaysRepository.save(barangay);

    await this.auditLogsService.record(
      userId, 'CREATE', 'barangays', savedBarangay.id,
    );

    return savedBarangay;
  }

  async findAll() {
    return await this.barangaysRepository.find();
  }

  async findOne(id: number) {
    const barangay = await this.barangaysRepository.findOne({
      where: { id },
    });

    if (!barangay) {
      throw new NotFoundException('Barangay not found');
    }

    return barangay;
  }

  async update(id: number, updateData: UpdateBarangayDto, userId: number) {
    const barangay = await this.findOne(id);

    const newName = updateData.name ?? barangay.name;
    const newMunicipality = updateData.municipality ?? barangay.municipality;

    const existingBarangay = await this.barangaysRepository.findOne({
      where: {
        name: newName,
        municipality: newMunicipality,
      },
    });

    if (existingBarangay && existingBarangay.id !== id) {
      throw new ConflictException('Barangay already exists in this municipality');
    }

    Object.assign(barangay, updateData);

    const updatedBarangay = await this.barangaysRepository.save(barangay);

    await this.auditLogsService.record(
      userId, 'UPDATE', 'barangays', updatedBarangay.id,
    );

    return updatedBarangay;
  }

  async remove(id: number, userId: number) {
    const barangay = await this.findOne(id);

    await this.barangaysRepository.remove(barangay);

    await this.auditLogsService.record(
      userId, 'DELETE', 'barangays', id,
    );

    return { message: 'Barangay deleted successfully' };
  }
}
