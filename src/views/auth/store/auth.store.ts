import { create } from 'zustand';
import { loginAction } from '../../../network/auth/login.action';
import { User } from '../../../types/models/user.model';
import { checkAuthAction } from '../../../network/auth/check-auth.action';

type AuthStatus = 'authenticated' | 'not-authenticated' | 'checking';

type AuthState = {
    // properties
    user: User | null;
    token: string | null;
    authStatus: AuthStatus;
    isLoggingOut: boolean;

    // actions
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    checkAuthStatus: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()((set) => ({
    user: null,
    token: null,
    authStatus: 'checking',
    isLoggingOut: false,

    login: async (email: string, password: string) => {
        try {
            const data = await loginAction({ email, password });
            if (!data) return false;
            localStorage.setItem('token', data.token);
            set({ user: data.user, token: data.token, authStatus: 'authenticated' });
            return true;
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            localStorage.removeItem('token');
            set({ user: null, token: null, authStatus: 'not-authenticated' })
            return false;
        }
    },

    logout: async () => {
        set({ isLoggingOut: true });
        await new Promise((res) => setTimeout(res, 800));

        localStorage.removeItem('token');
        set({ user: null, token: null, authStatus: 'not-authenticated', isLoggingOut: false })
    },

    checkAuthStatus: async () => {
        try {
            const { user, token } = await checkAuthAction();
            set({
                user: user,
                token: token,
                authStatus: 'authenticated',
            });
            return true;
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            set({
                user: null,
                token: null,
                authStatus: 'not-authenticated',
            });
            return false;
        }
    },
}))