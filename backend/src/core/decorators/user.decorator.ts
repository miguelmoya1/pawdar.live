import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { DecodedIdToken } from 'firebase-admin/auth';

export const User = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): DecodedIdToken => {
    const request = ctx.switchToHttp().getRequest<FastifyRequest>();

    if (!request.user) {
      throw new UnauthorizedException('NO_AUTHENTICATED_USER');
    }

    return request.user;
  },
);
