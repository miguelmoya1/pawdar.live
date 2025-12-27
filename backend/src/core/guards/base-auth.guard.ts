import {
  ExecutionContext,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import * as admin from 'firebase-admin';

interface FirebaseError extends Error {
  code?: string;
  errorInfo?: { code: string; message: string };
}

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
      const firebaseError = error as FirebaseError;
      const errorCode = firebaseError.errorInfo?.code || firebaseError.code;

      console.error('[Auth] Firebase verification failed:', {
        code: errorCode,
        message: firebaseError.message,
        emulatorHost: process.env['FIREBASE_AUTH_EMULATOR_HOST'],
      });

      if (errorCode === 'app/network-error') {
        throw new ServiceUnavailableException('FIREBASE_CONNECTION_ERROR');
      }

      throw new UnauthorizedException('INVALID_AUTH_TOKEN');
    }
  }
}
