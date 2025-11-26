import { UserService } from '../services/user.service';
import { AuthGuard } from './auth-guard.guard';

describe('AuthGuard', () => {
  it('should be defined', () => {
    const userService = {
      ensureExistsAndGet: jest.fn(),
    } as any as UserService;
    expect(new AuthGuard(userService)).toBeDefined();
  });
});
