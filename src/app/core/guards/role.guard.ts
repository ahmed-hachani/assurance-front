import { inject } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole, getDashboardRouteForRole } from '../enums/roles.enum';

export const roleGuard = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  // Get the required roles from the route data
  const requiredRoles = route.data['roles'] as UserRole[];
  
  // If no roles are required, allow access
  if (!requiredRoles || requiredRoles.length === 0) {
    return true;
  }
  
  // Get user's roles
  const userRoles = authService.getUserRoles();
  
  // Check if the user has any of the required roles
  const hasRequiredRole = requiredRoles.some(role => userRoles.includes(role));
  
  // If user has any of the required roles, allow access
  if (hasRequiredRole) {
    return true;
  }
  
  // If user has different roles, redirect to their appropriate dashboard
  const dashboardRoute = getDashboardRouteForRole(userRoles);
  return router.createUrlTree([dashboardRoute]);
}; 