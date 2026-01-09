import { Navigate } from 'react-router-dom';
import { useAuthStore } from './views/auth/store/auth.store';


interface RequireRoleProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

export function RequireRole({ allowedRoles, children }: RequireRoleProps) {
  const {user} = useAuthStore()
//   const location = useLocation();

  if (!user) {
    // return <Navigate to="/" state={{ from: location }} replace />;
    return <Navigate to="/" />;
  }

  if (!allowedRoles.includes(user.role.name)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return <>{children}</>;
}
