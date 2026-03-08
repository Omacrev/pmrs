import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * Middleware that extracts tenant context from the request.
 * Tenant is determined from the authenticated user's JWT token.
 * This middleware runs after auth and sets the tenant context on the request.
 */
@Injectable()
export class TenantMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    // Tenant ID is extracted from JWT payload by the auth guard
    // This middleware can be extended for header-based tenant resolution
    const tenantHeader = req.headers['x-tenant-id'];
    if (tenantHeader && typeof tenantHeader === 'string') {
      (req as unknown as Record<string, unknown>).tenantIdFromHeader = tenantHeader;
    }
    next();
  }
}
