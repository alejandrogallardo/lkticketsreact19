import { type PropsWithChildren, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Router from './router'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useAuthStore } from './views/auth/store/auth.store'
import { CustomFullScreenLoading } from './components/CustomFullScreenLoading'

const queryClient = new QueryClient()

const CheckAuthProvider = ({ children }: PropsWithChildren) => {
  const { checkAuthStatus, isLoggingOut } = useAuthStore();

  const { isLoading } = useQuery({
    queryKey: ['auth'],
    queryFn: checkAuthStatus,
    retry: false,
    /*refetchInterval: 1000 * 60 * 1.5, esto son 90 segundos*/
    refetchInterval: 1000 * 60 * 90,
    refetchOnWindowFocus: true,
  });
  if (isLoading || isLoggingOut) return <CustomFullScreenLoading text={`${isLoggingOut ? 'Cerrando sesión...' : 'Verificando autenticación...'}`} />;
  
  return children;
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <CheckAuthProvider>
        <Router />
      </CheckAuthProvider>
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
)
