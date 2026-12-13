
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Farmer } from './farmer.entity.js';
import { CreateFarmerDto } from './dto/create-farmer.dto.js';
import { UpdateFarmerDto } from './dto/update-farmer.dto.js';
import { AuditLogsService } from '../audit-logs/audit-logs.service.js';

@Injectable()
export class FarmersService {
  constructor(
    @InjectRepository(Farmer)
    private readonly farmersRepository: Repository<Farmer>,

    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createFarmerDto: CreateFarmerDto, userId: number) {
    const existingFarmer = await this.farmersRepository.findOne({
      where: { farmerNo: createFarmerDto.farmerNo },
    });

    if (existingFarmer) {
      throw new ConflictException('Farmer number already exists');
    }

    const farmer = this.farmersRepository.create({
      barangayId: createFarmerDto.barangayId,
      registeredBy: userId,
      farmerNo: createFarmerDto.farmerNo,
      firstName: createFarmerDto.firstName,
      lastName: createFarmerDto.lastName,
      contactNo: createFarmerDto.contactNo,
      farmSizeHa: createFarmerDto.farmSizeHa,
      mainCrop: createFarmerDto.mainCrop,
      isActive: createFarmerDto.isActive ?? true,
      consentGiven: createFarmerDto.consentGiven,
      consentAt: createFarmerDto.consentAt ?? null,
    });

    const savedFarmer = await this.farmersRepository.save(farmer);

    await this.auditLogsService.record(
      userId,
      'CREATE',
      'farmers',
      savedFarmer.id,
    );

    return savedFarmer;
  }

  async findAll() {
    return await this.farmersRepository.find();
  }

  async findOne(id: number) {
    const farmer = await this.farmersRepository.findOne({
      where: { id },
    });

    if (!farmer) {
      throw new NotFoundException('Farmer not found');
    }

    return farmer;
  }

  async update(id: number, updateData: UpdateFarmerDto, userId: number) {
    const farmer = await this.findOne(id);

    if (updateData.farmerNo && updateData.farmerNo !== farmer.farmerNo) {
      const existingFarmer = await this.farmersRepository.findOne({
        where: { farmerNo: updateData.farmerNo },
      });

      if (existingFarmer) {
        throw new ConflictException('Farmer number already exists');
      }
    }

    Object.assign(farmer, updateData);

    const updatedFarmer = await this.farmersRepository.save(farmer);

    await this.auditLogsService.record(
      userId,
      'UPDATE',
      'farmers',
      updatedFarmer.id,
    );

    return updatedFarmer;
  }

  async remove(id: number, userId: number) {
    const farmer = await this.findOne(id);

    await this.farmersRepository.remove(farmer);

    await this.auditLogsService.record(
      userId,
      'DELETE',
      'farmers',
      id,
    );

    return { message: 'Farmer deleted successfully' };
  }
}
