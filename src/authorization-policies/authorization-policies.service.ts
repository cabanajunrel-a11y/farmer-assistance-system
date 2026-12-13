
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AuthorizationPolicy } from './authorization-policy.entity.js';
import { CreateAuthorizationPolicyDto } from './dto/create-authorization-policy.dto.js';
import { UpdateAuthorizationPolicyDto } from './dto/update-authorization-policy.dto.js';

@Injectable()
export class AuthorizationPoliciesService {
  constructor(
    @InjectRepository(AuthorizationPolicy)
    private readonly policiesRepository: Repository<AuthorizationPolicy>,
  ) {}

  async create(createDto: CreateAuthorizationPolicyDto) {
    const policy = this.policiesRepository.create(createDto);

    try {
      return await this.policiesRepository.save(policy);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'driverError' in error &&
        typeof error.driverError === 'object' &&
        error.driverError !== null &&
        'code' in error.driverError &&
        error.driverError.code === '23503'
      ) {
        throw new ConflictException('The specified role does not exist');
      }

      throw error;
    }
  }

  async findAll() {
    return await this.policiesRepository.find();
  }

  async findOne(id: number) {
    const policy = await this.policiesRepository.findOne({
      where: { id },
    });

    if (!policy) {
      throw new NotFoundException('Authorization policy not found');
    }

    return policy;
  }

  async update(id: number, updateDto: UpdateAuthorizationPolicyDto) {
    const policy = await this.findOne(id);

    Object.assign(policy, updateDto);

    try {
      return await this.policiesRepository.save(policy);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'driverError' in error &&
        error.driverError !== null &&
        typeof error.driverError === 'object' &&
        'code' in error.driverError &&
        error.driverError.code === '23503'
      ) {
        throw new ConflictException('The specified role does not exist');
      }

      throw error;
    }
  }

  async remove(id: number) {
    const policy = await this.findOne(id);

    await this.policiesRepository.remove(policy);

    return {
      message: 'Authorization policy deleted successfully',
    };
  }

  // Check whether a role has a specific permission
  async hasPermission(
    roleId: number,
    permissionName: string,
  ): Promise<boolean> {
    const policy = await this.policiesRepository.findOne({
      where: {
        roleId,
        permissionName,
        isGranted: true,
      },
    });

    return !!policy;
  }
}
