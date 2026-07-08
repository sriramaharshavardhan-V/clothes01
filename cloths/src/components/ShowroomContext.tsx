'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface SelectionItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  qty: number;
  rack?: string;
  section?: string;
  floor?: number;
}

interface UserSession {
  id?: string;
  email?: string;
  name: string;
  role: 'salesperson' | 'customer';
  customerNumber?: string;
}

interface ShowroomContextType {
  kioskMode: boolean;
  toggleKioskMode: () => void;
  selectionList: SelectionItem[];
  addToSelectionList: (item: SelectionItem) => void;
  removeFromSelectionList: (productId: string, size: string, color: string) => void;
  clearSelectionList: () => void;
  user: UserSession | null;
  loginUser: (userSession: UserSession) => void;
  logoutUser: () => void;
}

const ShowroomContext = createContext<ShowroomContextType | undefined>(undefined);

export function ShowroomProvider({ children }: { children: React.ReactNode }) {
  const [kioskMode, setKioskMode] = useState<boolean>(false);
  const [selectionList, setSelectionList] = useState<SelectionItem[]>([]);
  const [user, setUser] = useState<UserSession | null>(null);

  // Load selection list & sessions from localStorage on mount
  useEffect(() => {
    const savedKiosk = localStorage.getItem('kioskMode');
    if (savedKiosk === 'true') setKioskMode(true);

    const savedSelection = localStorage.getItem('selectionList');
    if (savedSelection) {
      try {
        setSelectionList(JSON.parse(savedSelection));
      } catch (e) {
        console.error("Failed to parse selection list", e);
      }
    }

    const savedUser = localStorage.getItem('userSession');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user session", e);
      }
    }
  }, []);

  const toggleKioskMode = () => {
    setKioskMode((prev) => {
      const next = !prev;
      localStorage.setItem('kioskMode', String(next));
      return next;
    });
  };

  const addToSelectionList = (item: SelectionItem) => {
    setSelectionList((prev) => {
      // Check if item with same size/color is already selected
      const existingIdx = prev.findIndex(
        (i) => i.productId === item.productId && i.size === item.size && i.color === item.color
      );
      
      let nextList = [...prev];
      if (existingIdx !== -1) {
        nextList[existingIdx].qty += item.qty;
      } else {
        nextList.push(item);
      }
      localStorage.setItem('selectionList', JSON.stringify(nextList));
      return nextList;
    });
  };

  const removeFromSelectionList = (productId: string, size: string, color: string) => {
    setSelectionList((prev) => {
      const nextList = prev.filter(
        (i) => !(i.productId === productId && i.size === size && i.color === color)
      );
      localStorage.setItem('selectionList', JSON.stringify(nextList));
      return nextList;
    });
  };

  const clearSelectionList = () => {
    setSelectionList([]);
    localStorage.removeItem('selectionList');
  };

  const loginUser = (userSession: UserSession) => {
    setUser(userSession);
    localStorage.setItem('userSession', JSON.stringify(userSession));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('userSession');
    // Clear cookies via standard post/get or document.cookie
    document.cookie = 'token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  };

  return (
    <ShowroomContext.Provider
      value={{
        kioskMode,
        toggleKioskMode,
        selectionList,
        addToSelectionList,
        removeFromSelectionList,
        clearSelectionList,
        user,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </ShowroomContext.Provider>
  );
}

export function useShowroom() {
  const context = useContext(ShowroomContext);
  if (!context) {
    throw new Error('useShowroom must be used within a ShowroomProvider');
  }
  return context;
}
