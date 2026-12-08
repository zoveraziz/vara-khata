'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ensureFreshResetOnce } from '@/lib/initialData';
import { getSupabase, hashPassword } from '@/lib/supabase';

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
    propertyName?: string;
    propertyAddress?: string;
    referralCode?: string;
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
    const digitsOnly = cleanContact.replace(/[^0-9]/g, '').replace(/^88/, '');

    // 1. Try Supabase Cloud Database first (enables cross-device login!)
    try {
      const sb = getSupabase();
      const { data: cloudUser, error } = await sb
        .from('vk_users')
        .select('*')
        .eq('phone', digitsOnly)
        .maybeSingle();

      if (!error && cloudUser) {
        if (cloudUser.password_hash) {
          const inputHash = await hashPassword(password || '');
          if (inputHash !== cloudUser.password_hash) {
            return { success: false, message: 'পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে আবার চেষ্টা করুন।' };
          }
        }

        const mappedUser: UserAccount = {
          id: cloudUser.id,
          name: cloudUser.name,
          phone: cloudUser.phone,
          propertyName: cloudUser.property_name || '',
          propertyAddress: cloudUser.property_address || 'বাংলাদেশ',
          role: 'owner',
          createdAt: (cloudUser.created_at || new Date().toISOString()).split('T')[0],
        };

        exitDemoMode();
        setCurrentUser(mappedUser);
        localStorage.setItem('vk_auth_user', JSON.stringify(mappedUser));
        return { success: true, message: 'লগইন সফল হয়েছে!' };
      }
    } catch (e) {
      console.warn('Supabase login fallback to local:', e);
    }

    // 2. Fallback to local browser cache if user registered locally before cloud sync
    let latestUsers = users;
    try {
      const saved = localStorage.getItem('vk_all_users');
      if (saved) latestUsers = JSON.parse(saved);
    } catch {}

    const foundUser = latestUsers.find(
      (u) =>
        u.phone.replace(/[^0-9]/g, '').replace(/^88/, '') === digitsOnly ||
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
    }

    return { success: false, message: 'এই নম্বর বা ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি। অনুগ্রহ করে সাইনআপ করুন।' };
  };

  const register = async (params: {
    name: string;
    phone: string;
    email?: string;
    password?: string;
    propertyName?: string;
    propertyAddress?: string;
    referralCode?: string;
  }) => {
    const cleanPhone = params.phone.trim().replace(/[^0-9]/g, '').replace(/^88/, '');
    if (cleanPhone.length < 11) {
      return { success: false, message: 'সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।' };
    }

    const sb = getSupabase();
    try {
      const { data: existingCloud } = await sb
        .from('vk_users')
        .select('id')
        .eq('phone', cleanPhone)
        .maybeSingle();

      if (existingCloud) {
        return { success: false, message: 'এই মোবাইল নম্বর দিয়ে আগেই একটি অ্যাকাউন্ট খোলা আছে। দয়া করে লগইন করুন।' };
      }
    } catch (e) {
      console.warn('Supabase duplicate check error:', e);
    }

    const newUserId = `user-${Date.now()}`;
    const todayIso = new Date().toISOString().split('T')[0];
    const pwHash = params.password?.trim() ? await hashPassword(params.password.trim()) : '';
    const cleanPropName = (params.propertyName || '').trim();
    const cleanPropAddress = (params.propertyAddress || '').trim();

    // Persist user account to Supabase PostgreSQL
    try {
      const { error: insertErr } = await sb.from('vk_users').insert({
        id: newUserId,
        phone: cleanPhone,
        name: params.name.trim(),
        password_hash: pwHash,
        property_name: cleanPropName,
        property_address: cleanPropAddress,
        referred_by_agent_code: params.referralCode?.trim().toUpperCase() || null,
      });

      if (insertErr) {
        if (insertErr.code === '23505') {
          return { success: false, message: 'এই মোবাইল নম্বর দিয়ে আগেই একটি অ্যাকাউন্ট খোলা আছে। দয়া করে লগইন করুন।' };
        }
        console.warn('Supabase vk_users insert warning:', insertErr.message);
      } else {
        // Seed initial workspace row (empty properties list if user skips property during quick signup)
        const initialProperties = cleanPropName
          ? [
              {
                id: `prop-${newUserId}`,
                name: cleanPropName,
                address: cleanPropAddress || 'সিলেট, বাংলাদেশ',
                totalFloors: 1,
                createdAt: todayIso,
              },
            ]
          : [];

        await sb.from('vk_user_workspaces').upsert(
          {
            user_id: newUserId,
            properties: initialProperties,
            flats: [],
            tenants: [],
            bills: [],
            payments: [],
            expenses: [],
            notices: [],
            parking_slots: [],
            reminder_logs: [],
          },
          { onConflict: 'user_id' }
        );
      }
    } catch (e) {
      console.warn('Supabase register sync warning:', e);
    }

    const newUser: UserAccount = {
      id: newUserId,
      name: params.name.trim(),
      phone: cleanPhone,
      email: params.email?.trim() || undefined,
      password: params.password?.trim() || undefined,
      propertyName: cleanPropName,
      propertyAddress: cleanPropAddress,
      role: 'owner',
      createdAt: todayIso,
    };

    let latestUsers = users;
    try {
      const saved = localStorage.getItem('vk_all_users');
      if (saved) latestUsers = JSON.parse(saved);
    } catch {}
    const updatedUsers = [...latestUsers.filter((u) => u.phone !== cleanPhone), newUser];

    exitDemoMode();
    setUsers(updatedUsers);
    setCurrentUser(newUser);

    localStorage.setItem('vk_all_users', JSON.stringify(updatedUsers));
    localStorage.setItem('vk_auth_user', JSON.stringify(newUser));

    return { success: true, message: 'অভিনন্দন! আপনার অ্যাকাউন্ট সফলভাবে ক্লাউডে তৈরি হয়েছে।', user: newUser };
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
