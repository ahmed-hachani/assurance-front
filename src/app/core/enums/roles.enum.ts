export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  BORROWER = 'borrower',
  INVESTOR = 'investor',
  INSURED = 'insured',
  GUARANTOR = 'guarantor'
}

// Helper function to get the dashboard route for a role
export function getDashboardRouteForRole(roles: UserRole[]): string {
  // If user has multiple roles, prioritize them in this order
  if (roles.includes(UserRole.ADMIN)) {
    return '/dashboard';
  } else if (roles.includes(UserRole.BORROWER)) {
    return '/borrower-dashboard';
  } else if (roles.includes(UserRole.INVESTOR)) {
    return '/investor-dashboard';
  } else if (roles.includes(UserRole.INSURED)) {
    return '/insured-dashboard';
  } else if (roles.includes(UserRole.GUARANTOR)) {
    return '/guarantor-dashboard';
  } else if (roles.includes(UserRole.USER)) {
    return '/user-dashboard';
  } else {
    return '/login';
  }
} 