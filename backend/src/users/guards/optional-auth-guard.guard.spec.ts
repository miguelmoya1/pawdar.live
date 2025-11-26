import { UserService } from '../services/user.service';
import { OptionalAuthGuard } from './optional-auth-guard.guard';

describe('OptionalAuthGuard', () => {
  it('should be defined', () => {
    const userService = {
      ensureExistsAndGet: jest.fn(),
    } as any as UserService;
    expect(new OptionalAuthGuard(userService)).toBeDefined();
  });
});
