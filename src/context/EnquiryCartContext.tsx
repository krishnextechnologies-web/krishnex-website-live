import React, { createContext, useContext, useEffect, useState } from 'react';
import { CatalogItem } from '../data/catalog';

export interface EnquiryCartEntry {
  item: CatalogItem;
  qty: number;
}

interface EnquiryCartContextValue {
  entries: EnquiryCartEntry[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: CatalogItem) => void;
  removeItem: (itemId: string) => void;
  updateQty: (itemId: string, qty: number) => void;
  clearCart: () => void;
  totalCount: number;
}

const STORAGE_KEY = 'krishnex_enquiry_list_v1';

const EnquiryCartContext = createContext<EnquiryCartContextValue | undefined>(undefined);

/**
 * Future e-commerce-ready enquiry basket.
 * Persists selected hardware/component enquiries in localStorage and generates a
 * consolidated WhatsApp quotation message—never simulating completed payments.
 */
export function EnquiryCartProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<EnquiryCartEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const addItem = (item: CatalogItem) => {
    setEntries((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) => (e.item.id === item.id ? { ...e, qty: e.qty + 1 } : e));
      }
      return [...prev, { item, qty: 1 }];
    });
    setIsDrawerOpen(true);
  };

  const removeItem = (itemId: string) => {
    setEntries((prev) => prev.filter((e) => e.item.id !== itemId));
  };

  const updateQty = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeItem(itemId);
      return;
    }
    setEntries((prev) => prev.map((e) => (e.item.id === itemId ? { ...e, qty } : e)));
  };

  const clearCart = () => setEntries([]);

  const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);

  return (
    <EnquiryCartContext.Provider
      value={{
        entries,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        removeItem,
        updateQty,
        clearCart,
        totalCount,
      }}
    >
      {children}
    </EnquiryCartContext.Provider>
  );
}

export function useEnquiryCart(): EnquiryCartContextValue {
  const ctx = useContext(EnquiryCartContext);
  if (!ctx) {
    throw new Error('useEnquiryCart must be used within an EnquiryCartProvider');
  }
  return ctx;
}
