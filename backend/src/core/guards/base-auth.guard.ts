import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import * as admin from 'firebase-admin';

export abstract class BaseAuthGuard {
  #extractToken(request: FastifyRequest) {
    const [type, token] = request.headers['authorization']?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  protected async validateFirebaseToken(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<FastifyRequest>();
    const token = this.#extractToken(request);

    if (!token) {
      throw new UnauthorizedException('AUTH_TOKEN_MISSING');
    }

    try {
      const firebaseUser = await admin.auth().verifyIdToken(token);
      return firebaseUser;
    } catch (error) {
      console.log(error);
      throw new UnauthorizedException('INVALID_AUTH_TOKEN');
    }
  }
}
