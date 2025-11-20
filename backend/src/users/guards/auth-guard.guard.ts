import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { BaseAuthGuard } from '../../core/guards/base-auth.guard';
import { UserService } from '../services/user.service';

@Injectable()
export class AuthGuard extends BaseAuthGuard implements CanActivate {
  constructor(private usersService: UserService) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const firebaseUser = await this.validateFirebaseToken(context);

    const dbUser = await this.usersService.ensureExistsAndGet(firebaseUser);

    const request = context.switchToHttp().getRequest<FastifyRequest>();

    request.user = dbUser;

    return true;
  }
}
