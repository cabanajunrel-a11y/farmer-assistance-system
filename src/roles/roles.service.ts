
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Role } from './role.entity.js';
import { CreateRoleDto } from './dto/create-role.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly rolesRepository: Repository<Role>,
  ) {}

  async create(createDto: CreateRoleDto) {
    const existingRole = await this.rolesRepository.findOne({
      where: { name: createDto.name },
    });

    if (existingRole) {
      throw new ConflictException('Role name already exists');
    }

    const role = this.rolesRepository.create(createDto);

    return await this.rolesRepository.save(role);
  }

  async findAll() {
    return await this.rolesRepository.find();
  }

  async findOne(id: number) {
    const role = await this.rolesRepository.findOne({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  async update(id: number, updateDto: UpdateRoleDto) {
    const role = await this.findOne(id);

    if (updateDto.name) {
      const existingRole = await this.rolesRepository.findOne({
        where: { name: updateDto.name },
      });

      if (existingRole && existingRole.id !== id) {
        throw new ConflictException('Role name already exists');
      }
    }

    Object.assign(role, updateDto);

    return await this.rolesRepository.save(role);
  }

  async remove(id: number) {
    const role = await this.findOne(id);

    try {
      await this.rolesRepository.remove(role);
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'driverError' in error &&
        typeof error.driverError === 'object' &&
        error.driverError !== null &&
        'code' in error.driverError &&
        error.driverError.code === '23001'
      ) {
        throw new ConflictException(
          'Cannot delete this role because it is assigned to existing users',
        );
      }

      throw error;
    }

    return {
      message: 'Role deleted successfully',
    };
  }
}
