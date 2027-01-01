'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '@/lib/i18n';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isPrescriptionRequired: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'pharmacy_owner' | 'pharmacist' | 'billing_staff' | 'clinic_admin' | 'doctor' | 'receptionist' | 'delivery_staff' | 'customer';
  phone: string;
  token?: string;
}

interface AppContextType {
  lang: 'en' | 'ta';
  setLang: (lang: 'en' | 'ta') => void;
  t: typeof translations['en'];
  user: User | null;
  setUser: (user: User | null) => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isLoginOpen: boolean;
  setIsLoginOpen: (open: boolean) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  notifications: { id: string; title: string; message: string; time: string; read: boolean; type?: string; metadata?: any }[];
  addNotification: (title: string, message: string, type?: string, metadata?: any) => void;
  sendWhatsApp: (phone: string, text: string) => void;
  sendSMS: (phone: string, text: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedUser = localStorage.getItem('city_user');
        if (savedUser) setUser(JSON.parse(savedUser));
        const savedCart = localStorage.getItem('city_cart');
        if (savedCart) setCart(JSON.parse(savedCart));
      } catch (e) {
        // ignore
      }
    });
  }, []);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Welcome to City Clinic & City Pharmacy', message: 'Explore our 24/7 online pharmacy and medical clinic at Melur, Madurai.', time: 'Just now', read: false },
    { id: '2', title: 'Clinic Timings', message: 'Morning 09:00 AM - 01:00 PM | Evening 05:00 PM - 09:00 PM (Mon-Sat)', time: '1h ago', read: false }
  ]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('city_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('city_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('city_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  const addNotification = (title: string, message: string, type?: string, metadata?: any) => {
    setNotifications(prev => [
      { id: Date.now().toString(), title, message, time: 'Just now', read: false, type: type || 'general', metadata: metadata || {} },
      ...prev
    ]);
  };

  const sendWhatsApp = (phone: string, text: string) => {
    const cleanPhone = (phone || '8438678498').replace(/[^0-9]/g, '');
    const url = `https://wa.me/91${cleanPhone.slice(-10)}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    addNotification('WhatsApp Sent', `WhatsApp message opened for ${phone}`);
  };

  const sendSMS = (phone: string, text: string) => {
    const cleanPhone = (phone || '8438678498').replace(/[^0-9]/g, '');
    const url = `sms:${cleanPhone}?body=${encodeURIComponent(text)}`;
    window.open(url);
    addNotification('SMS Triggered', `SMS client opened for ${phone}`);
  };

  const t = translations[lang];

  return (
    <AppContext.Provider value={{
      lang, setLang, t, user, setUser,
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      isCartOpen, setIsCartOpen, isLoginOpen, setIsLoginOpen,
      isSidebarOpen, setIsSidebarOpen,
      notifications, addNotification,
      sendWhatsApp, sendSMS
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
