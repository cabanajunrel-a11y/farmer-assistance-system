
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

import {
  PERMISSIONS_KEY,
} from './permissions.decorator.js';

import {
  AuthorizationPoliciesService,
} from '../authorization-policies.service.js';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly policiesService: AuthorizationPoliciesService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [
        context.getHandler(),
        context.getClass(),
      ],
    );

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();

    const user = request.user as {
      userId: number;
      roleId: number;
    } | undefined;

    if (!user) {
      throw new ForbiddenException('User authentication is required');
    }

    for (const permission of requiredPermissions) {
      const hasPermission = await this.policiesService.hasPermission(
        user.roleId,
        permission,
      );

      if (!hasPermission) {
        throw new ForbiddenException(
          `You do not have permission: ${permission}`,
        );
      }
    }

    return true;
  }
}
