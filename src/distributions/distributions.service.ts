import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Distribution } from './distribution.entity.js';
import { CreateDistributionDto } from './dto/create-distribution.dto.js';
import { UpdateDistributionDto } from './dto/update-distribution.dto.js';

@Injectable()
export class DistributionsService {
  constructor(
    @InjectRepository(Distribution)
    private readonly distributionsRepository: Repository<Distribution>,
  ) {}

  async create(createDto: CreateDistributionDto) {
    const distribution = this.distributionsRepository.create(createDto);

    try {
      return await this.distributionsRepository.save(distribution);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified assistance request or user does not exist',
        );
      }

      throw error;
    }
  }

  async findAll() {
    return await this.distributionsRepository.find();
  }

  async findOne(id: number) {
    const distribution = await this.distributionsRepository.findOne({
      where: { id },
    });

    if (!distribution) {
      throw new NotFoundException('Distribution not found');
    }

    return distribution;
  }

  async update(id: number, updateDto: UpdateDistributionDto) {
    const distribution = await this.findOne(id);

    Object.assign(distribution, updateDto);

    try {
      return await this.distributionsRepository.save(distribution);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === '23503'
      ) {
        throw new ConflictException(
          'The specified assistance request or user does not exist',
        );
      }

      throw error;
    }
  }

  async remove(id: number) {
    const distribution = await this.findOne(id);

    await this.distributionsRepository.remove(distribution);

    return {
      message: 'Distribution deleted successfully',
    };
  }
}