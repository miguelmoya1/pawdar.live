import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { UserDto } from '@pawdar/shared';
import { FastifyRequest } from 'fastify';
import { BaseAuthGuard } from './base-auth.guard';

@Injectable()
export class AdminGuard extends BaseAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext) {
    await this.validateFirebaseToken(context);

    const request = context.switchToHttp().getRequest<FastifyRequest>();
    const user = request.user as UserDto | undefined;

    if (!user || user.role !== 'ADMIN') {
      throw new ForbiddenException('ADMIN_ACCESS_REQUIRED');
    }

    return true;
  }
}
