import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { BaseAuthGuard } from '../../core/guards/base-auth.guard';
import { UserService } from '../services/user.service';

@Injectable()
export class OptionalAuthGuard extends BaseAuthGuard implements CanActivate {
  constructor(private usersService: UserService) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<FastifyRequest>();

    try {
      const firebaseUser = await this.validateFirebaseToken(context);

      const user = await this.usersService.ensureExistsAndGet(firebaseUser);
      request.user = user || undefined;
    } catch {
      request.user = undefined;
    }

    return true;
  }
}
