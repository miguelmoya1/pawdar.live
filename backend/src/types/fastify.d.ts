import type { UserDto } from '@pawdar/shared';

declare module 'fastify' {
  interface FastifyRequest {
    user?: UserDto;
  }
}
