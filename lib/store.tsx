'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, MenuItem, Category, Special, Order, User } from '@/types';

interface StoreState {
  // Cart
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItem: (itemId: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  getCartTotal: (menuItems: MenuItem[]) => number;

  // Menu
  menuItems: MenuItem[];
  categories: Category[];
  specials: Special[];
  setMenuItems: (items: MenuItem[]) => void;
  setCategories: (categories: Category[]) => void;
  setSpecials: (specials: Special[]) => void;

  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  // User/Auth
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;

  // UI State
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  
  // Admin
  isAdminAuthenticated: boolean;
  setIsAdminAuthenticated: (authenticated: boolean) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Cart
      cartItems: [],
      addToCart: (item) => {
        const existingItem = get().cartItems.find(ci => ci.itemId === item.itemId);
        if (existingItem) {
          set({
            cartItems: get().cartItems.map(ci =>
              ci.itemId === item.itemId
                ? { ...ci, qty: ci.qty + item.qty }
                : ci
            )
          });
        } else {
          set({ cartItems: [...get().cartItems, item] });
        }
      },
      removeFromCart: (itemId) => {
        set({
          cartItems: get().cartItems.filter(item => item.itemId !== itemId)
        });
      },
      updateCartItem: (itemId, updates) => {
        set({
          cartItems: get().cartItems.map(item =>
            item.itemId === itemId ? { ...item, ...updates } : item
          )
        });
      },
      clearCart: () => set({ cartItems: [] }),
      getCartTotal: (menuItems) => {
        return get().cartItems.reduce((total, cartItem) => {
          const menuItem = menuItems.find(item => item.id === cartItem.itemId);
          if (menuItem) {
            total += menuItem.price * cartItem.qty;
          }
          return total;
        }, 0);
      },

      // Menu
      menuItems: [],
      categories: [],
      specials: [],
      setMenuItems: (items) => set({ menuItems: items }),
      setCategories: (categories) => set({ categories }),
      setSpecials: (specials) => set({ specials }),

      // Orders
      orders: [],
      addOrder: (order) => set({ orders: [...get().orders, order] }),
      updateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map(order =>
            order.id === orderId ? { ...order, status } : order
          )
        });
      },

      // User/Auth
      currentUser: null,
      setCurrentUser: (user) => set({ currentUser: user }),

      // UI State
      isChatOpen: false,
      setIsChatOpen: (open) => set({ isChatOpen: open }),

      // Admin
      isAdminAuthenticated: false,
      setIsAdminAuthenticated: (authenticated) => set({ isAdminAuthenticated: authenticated })
    }),
    {
      name: 'redvers-store',
      partialize: (state) => ({
        cartItems: state.cartItems,
        isAdminAuthenticated: state.isAdminAuthenticated
      })
    }
  )
);