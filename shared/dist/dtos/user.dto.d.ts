import { UserRole } from '../constants/user.constants';
export type UserDto = {
    id: string;
    uid: string;
    email: string;
    name: string;
    image: string | null;
    fcmTokens: string[];
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};
export type UpdateUserDto = Partial<Pick<UserDto, 'name' | 'fcmTokens'>>;
//# sourceMappingURL=user.dto.d.ts.map