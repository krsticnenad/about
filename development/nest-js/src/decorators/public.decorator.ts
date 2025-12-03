import { SetMetadata } from '@nestjs/common';

/**
 * Marks a route or handler as public, bypassing authentication guards.
 *
 * Can be applied to controllers or individual route handlers to indicate
 * that no authentication is required to access them.
 */
export const Public = () => SetMetadata('isPublic', true);
