import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  height: number;
  weight: number;
  activityLevel: string;
  darkMode: boolean;
  profilePicture?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  darkMode: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  toggleDarkMode: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      darkMode: false,

      login: async (email: string, password: string) => {
        try {
          const response = await axios.post('/api/auth/login', { email, password });
          const { token, user } = response.data;
          
          set({
            user,
            token,
            isAuthenticated: true,
            darkMode: user.darkMode || false,
          });

          // Set default authorization header
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } catch (error) {
          throw error;
        }
      },

      register: async (userData: any) => {
        try {
          const response = await axios.post('/api/auth/register', userData);
          const { token, user } = response.data;
          
          set({
            user,
            token,
            isAuthenticated: true,
            darkMode: false,
          });

          // Set default authorization header
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } catch (error) {
          throw error;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });

        // Remove authorization header
        delete axios.defaults.headers.common['Authorization'];
      },

      updateProfile: async (updates: Partial<User>) => {
        try {
          const response = await axios.patch('/api/auth/profile', updates);
          const { user } = response.data;
          
          set({
            user,
            darkMode: user.darkMode || get().darkMode,
          });
        } catch (error) {
          throw error;
        }
      },

      toggleDarkMode: () => {
        const newDarkMode = !get().darkMode;
        set({ darkMode: newDarkMode });
        
        // Update user preference if authenticated
        if (get().isAuthenticated) {
          get().updateProfile({ darkMode: newDarkMode });
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        darkMode: state.darkMode,
      }),
    }
  )
);

// Set axios default header on app initialization
const token = useAuthStore.getState().token;
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}