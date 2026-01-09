import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { firebaseAuthService } from '../services/FirebaseAuthService';
// Removed timestamp mutation (lastLogin/createdAt) per user request.

interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'super_admin';
}

interface AdminAuthContextType {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};

interface AdminAuthProviderProps {
  children: ReactNode;
}

export const AdminAuthProvider: React.FC<AdminAuthProviderProps> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore current Firebase admin session if exists
    const restore = async () => {
      try {
        const fbAdmin = await firebaseAuthService.getCurrentAdmin();
        if (fbAdmin && fbAdmin.isActive) {
          const mapped: AdminUser = {
            id: fbAdmin.uid,
            username: fbAdmin.displayName || fbAdmin.email.split('@')[0],
            email: fbAdmin.email,
            role: fbAdmin.role === 'superadmin' ? 'super_admin' : 'admin',
          };
          setAdmin(mapped);
          localStorage.setItem('adminData', JSON.stringify(mapped));
        } else {
          localStorage.removeItem('adminData');
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const fbAdmin = await firebaseAuthService.signInAdmin(email, password);
      if (fbAdmin && fbAdmin.isActive) {
        const mapped: AdminUser = {
          id: fbAdmin.uid,
          username: fbAdmin.displayName || fbAdmin.email.split('@')[0],
          email: fbAdmin.email,
          role: fbAdmin.role === 'superadmin' ? 'super_admin' : 'admin',
        };
        setAdmin(mapped);
        localStorage.setItem('adminData', JSON.stringify(mapped));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    firebaseAuthService.signOut();
    localStorage.removeItem('adminData');
    setAdmin(null);
  };

  const value = {
    admin,
    isAuthenticated: !!admin,
    login,
    logout,
    loading,
  };

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};
