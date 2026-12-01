'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ensureFreshResetOnce } from '@/lib/initialData';

export type UserRole = 'owner' | 'manager';

export interface ManagerStaff {
  name: string;
  phone: string;
  addedAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  phone: string;
  email?: string;
  password?: string;
  propertyName: string;
  propertyAddress: string;
  role?: UserRole;
  createdAt: string;
}

interface AuthContextType {
  currentUser: UserAccount | null;
  isLoggedIn: boolean;
  authReady: boolean;
  isDemoMode: boolean;
  enterDemoMode: () => void;
  exitDemoMode: () => void;
  activeRole: UserRole;
  isOwner: boolean;
  isManager: boolean;
  switchRole: (role: UserRole) => void;
  managerStaff: ManagerStaff | null;
  saveManagerStaff: (staff: ManagerStaff | null) => void;
  login: (phoneOrEmail: string, password?: string) => Promise<{ success: boolean; message: string }>;
  register: (params: {
    name: string;
    phone: string;
    email?: string;
    password?: string;
    propertyName: string;
    propertyAddress: string;
  }) => Promise<{ success: boolean; message: string; user?: UserAccount }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [activeRole, setActiveRole] = useState<UserRole>('owner');
  const [managerStaff, setManagerStaff] = useState<ManagerStaff | null>(null);

  // Load auth state, demo mode, and role on mount
  useEffect(() => {
    try {
      ensureFreshResetOnce();

      const savedUsers = localStorage.getItem('vk_all_users');
      if (savedUsers) {
        setUsers(JSON.parse(savedUsers));
      } else {
        localStorage.setItem('vk_all_users', JSON.stringify([]));
      }

      const activeUser = localStorage.getItem('vk_auth_user');
      if (activeUser) {
        setCurrentUser(JSON.parse(activeUser));
      }

      const demoFlag = sessionStorage.getItem('vk_demo_mode') === 'true';
      const urlHasDemo =
        typeof window !== 'undefined' &&
        new URLSearchParams(window.location.search).get('demo') === 'true';

      if (urlHasDemo) {
        sessionStorage.setItem('vk_demo_mode', 'true');
        setIsDemoMode(true);
      } else if (demoFlag && !activeUser) {
        setIsDemoMode(true);
      }

      const savedRole = localStorage.getItem('vk_active_role') as UserRole;
      if (savedRole === 'owner' || savedRole === 'manager') {
        setActiveRole(savedRole);
      }

      const savedManager = localStorage.getItem('vk_manager_staff');
      if (savedManager) {
        setManagerStaff(JSON.parse(savedManager));
      }
    } catch (e) {
      console.warn('Auth storage error', e);
    } finally {
      setAuthReady(true);
    }
  }, []);

  const enterDemoMode = () => {
    try {
      sessionStorage.setItem('vk_demo_mode', 'true');
    } catch (e) {
      console.warn(e);
    }
    setIsDemoMode(true);
  };

  const exitDemoMode = () => {
    try {
      sessionStorage.removeItem('vk_demo_mode');
      // Clear temporary demo sandbox session entries so next demo starts crisp
      Object.keys(sessionStorage).forEach((k) => {
        if (k.startsWith('vk_demo_')) sessionStorage.removeItem(k);
      });
    } catch (e) {
      console.warn(e);
    }
    setIsDemoMode(false);
  };

  const switchRole = (role: UserRole) => {
    setActiveRole(role);
    try {
      localStorage.setItem('vk_active_role', role);
    } catch (e) {
      console.warn(e);
    }
  };

  const saveManagerStaff = (staff: ManagerStaff | null) => {
    setManagerStaff(staff);
    try {
      if (staff) {
        localStorage.setItem('vk_manager_staff', JSON.stringify(staff));
      } else {
        localStorage.removeItem('vk_manager_staff');
      }
    } catch (e) {
      console.warn(e);
    }
  };

  const login = async (phoneOrEmail: string, password?: string) => {
    const cleanContact = phoneOrEmail.trim().toLowerCase();
    // Read latest users list from localStorage in case another tab registered
    let latestUsers = users;
    try {
      const saved = localStorage.getItem('vk_all_users');
      if (saved) latestUsers = JSON.parse(saved);
    } catch {}

    const foundUser = latestUsers.find(
      (u) =>
        u.phone.replace(/[^0-9]/g, '') === cleanContact.replace(/[^0-9]/g, '') ||
        (u.email && u.email.toLowerCase() === cleanContact)
    );

    if (foundUser) {
      if (foundUser.password && password && foundUser.password !== password) {
        return { success: false, message: 'পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে আবার চেষ্টা করুন।' };
      }
      exitDemoMode();
      setCurrentUser(foundUser);
      setUsers(latestUsers);
      localStorage.setItem('vk_auth_user', JSON.stringify(foundUser));
      return { success: true, message: 'লগইন সফল হয়েছে!' };
    } else {
      return { success: false, message: 'এই নম্বর বা ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি। অনুগ্রহ করে সাইনআপ করুন।' };
    }
  };

  const register = async (params: {
    name: string;
    phone: string;
    email?: string;
    password?: string;
    propertyName: string;
    propertyAddress: string;
  }) => {
    const cleanPhone = params.phone.trim();
    let latestUsers = users;
    try {
      const saved = localStorage.getItem('vk_all_users');
      if (saved) latestUsers = JSON.parse(saved);
    } catch {}

    const existing = latestUsers.find(
      (u) => u.phone.replace(/[^0-9]/g, '') === cleanPhone.replace(/[^0-9]/g, '')
    );

    if (existing) {
      return { success: false, message: 'এই মোবাইল নম্বর দিয়ে আগেই একটি অ্যাকাউন্ট খোলা আছে। দয়া করে লগইন করুন।' };
    }

    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: params.name.trim(),
      phone: cleanPhone,
      email: params.email?.trim() || undefined,
      password: params.password?.trim() || undefined,
      propertyName: params.propertyName.trim(),
      propertyAddress: params.propertyAddress.trim() || 'ঢাকা, বাংলাদেশ',
      role: 'owner',
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updatedUsers = [...latestUsers, newUser];
    exitDemoMode();
    setUsers(updatedUsers);
    setCurrentUser(newUser);

    localStorage.setItem('vk_all_users', JSON.stringify(updatedUsers));
    localStorage.setItem('vk_auth_user', JSON.stringify(newUser));

    return { success: true, message: 'অভিনন্দন! আপনার অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।', user: newUser };
  };

  const logout = () => {
    exitDemoMode();
    setCurrentUser(null);
    try {
      localStorage.removeItem('vk_auth_user');
    } catch {}
    router.push('/');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: !!currentUser,
        authReady,
        isDemoMode,
        enterDemoMode,
        exitDemoMode,
        activeRole,
        isOwner: activeRole === 'owner',
        isManager: activeRole === 'manager',
        switchRole,
        managerStaff,
        saveManagerStaff,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
