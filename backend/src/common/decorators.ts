import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';
import { Role } from './enums';

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

export const AUDIT_KEY = 'auditAction';
export const Audit = (action: string) => SetMetadata(AUDIT_KEY, action);

export const RAW_RESPONSE_KEY = 'rawResponse';
// Trả dữ liệu gốc, không bọc ApiResponse (VNPay cần đúng format của họ)
export const RawResponse = () => SetMetadata(RAW_RESPONSE_KEY, true);

export interface AuthUser {
  id: number;
  email: string;
  role: Role;
  fullName: string;
}

export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext): AuthUser => {
  const req = ctx.switchToHttp().getRequest();
  return req.user;
});
