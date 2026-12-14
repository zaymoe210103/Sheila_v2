import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductById } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  Address,
  CartItem,
  ChatMessage,
  DemoOrderSummary,
  DemoUser,
  PendingProtectedAction,
  ToastMessage,
} from '../types';

const STORAGE_KEYS = {
  user: 'sheila.demoUser',
  cart: 'sheila.cart',
  wishlist: 'sheila.wishlist',
  addresses: 'sheila.addresses',
  lastOrder: 'sheila.lastDemoOrder',
};

const DEFAULT_DEMO_USER: DemoUser = {
  id: 'demo-user-01',
  fullName: 'May Thu Aung',
  email: 'maythu.demo@sheila.example',
  avatarColor: '#E9DFCE',
  avatarInitials: 'MT',
};

const INITIAL_DEMO_ADDRESSES: Address[] = [
  {
    id: 'addr-demo-1',
    recipientName: 'May Thu Aung (Demo)',
    detailedAddress: 'Sample Residence, Bahan Township (Demo Address — Not a live delivery location)',
    phonePrimary: '09 400 000 123',
    phoneSecondary: '',
    isDefault: true,
  },
];

function safeReadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJSON<T>(key: string, value: T | null): void {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function enforceAddressDefaultInvariant(list: Address[]): Address[] {
  const capped = list.slice(0, 3);
  if (capped.length === 0) return [];
  const defaultIdx = capped.findIndex((a) => a.isDefault);
  const chosenIdx = defaultIdx >= 0 ? defaultIdx : 0;
  return capped.map((a, idx) => ({ ...a, isDefault: idx === chosenIdx }));
}

function isSafeInternalPath(path: string | null | undefined): path is string {
  if (!path) return false;
  return path.startsWith('/') && !path.startsWith('//');
}

interface AppStateContextValue {
  // Router
  currentUrl: string;
  pathname: string;
  searchParams: URLSearchParams;
  navigate: (to: string, options?: { replace?: boolean }) => void;

  // Auth
  user: DemoUser | null;
  pendingAction: PendingProtectedAction | null;
  setPendingAction: (action: PendingProtectedAction | null) => void;
  loginDemo: (email: string, fullName?: string) => void;
  registerDemo: (fullName: string, email: string) => void;
  logoutDemo: () => void;
  updateProfileDemo: (updates: Partial<Pick<DemoUser, 'fullName' | 'email' | 'avatarImage'>>) => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: string, colorId: string, size: string, quantity?: number) => boolean;
  updateCartQty: (productId: string, colorId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, colorId: string, size: string) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;

  // Addresses (max 3, exact 1 default when >= 1)
  addresses: Address[];
  defaultAddress: Address | null;
  addAddress: (addr: Omit<Address, 'id'>) => { ok: boolean; error?: string };
  updateAddress: (id: string, addr: Omit<Address, 'id'>) => { ok: boolean };
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // Demo Checkout / Confirmation
  lastDemoOrder: DemoOrderSummary | null;
  placeDemoOrder: (addressId: string) => DemoOrderSummary | null;

  // Quick Add Sheet
  quickAddProductId: string | null;
  quickAddColorId: string | null;
  openQuickAdd: (productId: string, colorId?: string) => void;
  closeQuickAdd: () => void;

  // Support Chat Widget
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  chatMode: 'ai' | 'human';
  setChatMode: (mode: 'ai' | 'human') => void;
  aiMessages: ChatMessage[];
  humanMessages: ChatMessage[];
  sendChatMessage: (text: string, customBotReply?: { en: string; my: string }) => void;

  // Toasts
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t, locale } = useLanguage();

  // Client-side URL routing with History API
  const [currentUrl, setCurrentUrl] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return `${window.location.pathname}${window.location.search}` || '/';
  });

  useEffect(() => {
    const onPopState = () => {
      setCurrentUrl(`${window.location.pathname}${window.location.search}` || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const safeTo = isSafeInternalPath(to) ? to : '/';
    if (typeof window !== 'undefined') {
      if (options?.replace) {
        window.history.replaceState({}, '', safeTo);
      } else {
        window.history.pushState({}, '', safeTo);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setCurrentUrl(safeTo);
  }, []);

  const { pathname, searchParams } = useMemo(() => {
    const [rawPath, rawQuery = ''] = currentUrl.split('?');
    return {
      pathname: rawPath || '/',
      searchParams: new URLSearchParams(rawQuery),
    };
  }, [currentUrl]);

  // Persistent Demo States
  const [user, setUser] = useState<DemoUser | null>(() => safeReadJSON<DemoUser | null>(STORAGE_KEYS.user, null));
  const [cart, setCart] = useState<CartItem[]>(() => safeReadJSON<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => safeReadJSON<string[]>(STORAGE_KEYS.wishlist, []));
  const [addresses, setAddresses] = useState<Address[]>(() => {
    const stored = safeReadJSON<Address[] | null>(STORAGE_KEYS.addresses, null);
    return enforceAddressDefaultInvariant(stored ?? INITIAL_DEMO_ADDRESSES);
  });
  const [lastDemoOrder, setLastDemoOrder] = useState<DemoOrderSummary | null>(() =>
    safeReadJSON<DemoOrderSummary | null>(STORAGE_KEYS.lastOrder, null)
  );
  const [pendingAction, setPendingAction] = useState<PendingProtectedAction | null>(null);

  useEffect(() => safeWriteJSON(STORAGE_KEYS.user, user), [user]);
  useEffect(() => safeWriteJSON(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => safeWriteJSON(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => safeWriteJSON(STORAGE_KEYS.addresses, addresses), [addresses]);
  useEffect(() => safeWriteJSON(STORAGE_KEYS.lastOrder, lastDemoOrder), [lastDemoOrder]);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      setTimeout(() => {
        dismissToast(id);
      }, 4500);
    },
    [dismissToast]
  );

  // Quick Add Sheet State
  const [quickAddProductId, setQuickAddProductId] = useState<string | null>(null);
  const [quickAddColorId, setQuickAddColorId] = useState<string | null>(null);

  const openQuickAdd = useCallback((productId: string, colorId?: string) => {
    setQuickAddProductId(productId);
    setQuickAddColorId(colorId ?? null);
  }, []);

  const closeQuickAdd = useCallback(() => {
    setQuickAddProductId(null);
    setQuickAddColorId(null);
  }, []);

  // Auth Actions
  const completePendingAfterAuth = useCallback(
    (loggedInName: string) => {
      const action = pendingAction;
      setPendingAction(null);
      pushToast({ type: 'success', message: t('toast.loginSuccess', { name: loggedInName }) });

      if (action?.type === 'wishlist') {
        const product = getProductById(action.productId);
        setWishlist((prev) => (prev.includes(action.productId) ? prev : [...prev, action.productId]));
        if (product) {
          pushToast({ type: 'success', message: t('toast.addedToWishlist', { name: product.name }) });
        }
        navigate('/profile/wishlist');
        return;
      }
      if (action?.type === 'checkout') {
        navigate('/checkout');
        return;
      }
      if (action?.type === 'navigate' && isSafeInternalPath(action.path)) {
        navigate(action.path);
        return;
      }
      navigate('/profile');
    },
    [navigate, pendingAction, pushToast, t]
  );

  const loginDemo = useCallback(
    (email: string, fullName?: string) => {
      const cleanEmail = email.trim() || DEFAULT_DEMO_USER.email;
      const derivedName =
        fullName?.trim() ||
        (cleanEmail === DEFAULT_DEMO_USER.email
          ? DEFAULT_DEMO_USER.fullName
          : cleanEmail
              .split('@')[0]
              .replace(/[._-]+/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase()));
      const initials = derivedName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() || '')
        .join('') || 'SH';

      const nextUser: DemoUser = {
        id: 'demo-user-01',
        fullName: derivedName,
        email: cleanEmail,
        avatarColor: '#E9DFCE',
        avatarInitials: initials,
      };
      setUser(nextUser);
      completePendingAfterAuth(nextUser.fullName);
    },
    [completePendingAfterAuth]
  );

  const registerDemo = useCallback(
    (fullName: string, email: string) => {
      const cleanName = fullName.trim() || 'Sheila Member';
      const cleanEmail = email.trim();
      const initials = cleanName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() || '')
        .join('') || 'SH';

      const nextUser: DemoUser = {
        id: `demo-user-${Date.now()}`,
        fullName: cleanName,
        email: cleanEmail,
        avatarColor: '#E5C9C9',
        avatarInitials: initials,
      };
      setUser(nextUser);
      completePendingAfterAuth(nextUser.fullName);
    },
    [completePendingAfterAuth]
  );

  const logoutDemo = useCallback(() => {
    setUser(null);
    setPendingAction(null);
    pushToast({ type: 'info', message: t('toast.logoutSuccess') });
    if (pathname.startsWith('/profile') || pathname === '/checkout') {
      navigate('/');
    }
  }, [navigate, pathname, pushToast, t]);

  const updateProfileDemo = useCallback(
    (updates: Partial<Pick<DemoUser, 'fullName' | 'email' | 'avatarImage'>>) => {
      setUser((prev) => {
        if (!prev) return prev;
        const nextName = updates.fullName ?? prev.fullName;
        const initials =
          nextName
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase() || '')
            .join('') || prev.avatarInitials;
        return { ...prev, ...updates, avatarInitials: initials };
      });
    },
    []
  );

  // Cart Actions (with stock cap & product+color+size uniqueness)
  const addToCart = useCallback(
    (productId: string, colorId: string, size: string, quantity = 1): boolean => {
      const product = getProductById(productId);
      if (!product) return false;
      const color = product.colors.find((c) => c.id === colorId) || product.colors[0];
      const maxStock = color.stockBySize[size] ?? 0;
      if (maxStock <= 0) return false;

      let cappedWarning = false;
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.colorId === color.id && item.size === size
        );
        if (idx >= 0) {
          const existing = prev[idx];
          const nextQty = Math.min(maxStock, existing.quantity + quantity);
          if (existing.quantity + quantity > maxStock) cappedWarning = true;
          const copy = [...prev];
          copy[idx] = { ...existing, quantity: nextQty };
          return copy;
        }
        const initialQty = Math.min(maxStock, Math.max(1, quantity));
        return [...prev, { productId, colorId: color.id, size, quantity: initialQty }];
      });

      pushToast({
        type: 'success',
        message: cappedWarning
          ? t('product.stockLimitReached', { count: maxStock })
          : t('toast.addedToCart', { name: product.name }),
      });
      return true;
    },
    [pushToast, t]
  );

  const updateCartQty = useCallback(
    (productId: string, colorId: string, size: string, quantity: number) => {
      const product = getProductById(productId);
      const color = product?.colors.find((c) => c.id === colorId);
      const maxStock = color?.stockBySize[size] ?? 99;
      const clamped = Math.max(1, Math.min(maxStock, quantity));
      if (quantity > maxStock) {
        pushToast({ type: 'info', message: t('product.stockLimitReached', { count: maxStock }) });
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.colorId === colorId && item.size === size
            ? { ...item, quantity: clamped }
            : item
        )
      );
    },
    [pushToast, t]
  );

  const removeFromCart = useCallback(
    (productId: string, colorId: string, size: string) => {
      const product = getProductById(productId);
      let removedItem: CartItem | undefined;
      setCart((prev) => {
        removedItem = prev.find(
          (item) => item.productId === productId && item.colorId === colorId && item.size === size
        );
        return prev.filter(
          (item) => !(item.productId === productId && item.colorId === colorId && item.size === size)
        );
      });

      if (product) {
        pushToast({
          type: 'info',
          message: t('toast.removedFromCart', { name: product.name }),
          actionLabel: t('toast.undo'),
          onAction: () => {
            if (removedItem) {
              setCart((prev) => {
                const exists = prev.some(
                  (i) =>
                    i.productId === removedItem!.productId &&
                    i.colorId === removedItem!.colorId &&
                    i.size === removedItem!.size
                );
                return exists ? prev : [...prev, removedItem!];
              });
            }
          },
        });
      }
    },
    [pushToast, t]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const p = getProductById(item.productId);
      return sum + (p ? p.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  // Wishlist Actions
  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      if (!user) {
        setPendingAction({ type: 'wishlist', productId });
        navigate('/login');
        return;
      }
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) {
            pushToast({ type: 'info', message: t('toast.removedFromWishlist', { name: product.name }) });
          }
          return prev.filter((id) => id !== productId);
        }
        if (product) {
          pushToast({ type: 'success', message: t('toast.addedToWishlist', { name: product.name }) });
        }
        return [...prev, productId];
      });
    },
    [navigate, pushToast, t, user]
  );

  // Address CRUD (max 3, exact 1 default when >= 1)
  const addAddress = useCallback(
    (addr: Omit<Address, 'id'>): { ok: boolean; error?: string } => {
      if (addresses.length >= 3) {
        return { ok: false, error: t('address.maxLimitReached') };
      }
      const id = `addr-${Date.now()}`;
      const newAddr: Address = { ...addr, id };
      setAddresses((prev) => {
        let next = [...prev];
        if (newAddr.isDefault || next.length === 0) {
          next = next.map((a) => ({ ...a, isDefault: false }));
          newAddr.isDefault = true;
        }
        return enforceAddressDefaultInvariant([...next, newAddr]);
      });
      pushToast({ type: 'success', message: t('address.savedToast') });
      return { ok: true };
    },
    [addresses.length, pushToast, t]
  );

  const updateAddress = useCallback(
    (id: string, addr: Omit<Address, 'id'>): { ok: boolean } => {
      setAddresses((prev) => {
        let next = prev.map((a) => (a.id === id ? { ...addr, id } : a));
        if (addr.isDefault) {
          next = next.map((a) => ({ ...a, isDefault: a.id === id }));
        }
        return enforceAddressDefaultInvariant(next);
      });
      pushToast({ type: 'success', message: t('address.savedToast') });
      return { ok: true };
    },
    [pushToast, t]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => enforceAddressDefaultInvariant(prev.filter((a) => a.id !== id)));
      pushToast({ type: 'info', message: t('address.deletedToast') });
    },
    [pushToast, t]
  );

  const setDefaultAddress = useCallback(
    (id: string) => {
      setAddresses((prev) =>
        enforceAddressDefaultInvariant(prev.map((a) => ({ ...a, isDefault: a.id === id })))
      );
      pushToast({ type: 'success', message: t('address.defaultUpdatedToast') });
    },
    [pushToast, t]
  );

  const defaultAddress = useMemo(
    () => addresses.find((a) => a.isDefault) || addresses[0] || null,
    [addresses]
  );

  // Demo Order Placement
  const placeDemoOrder = useCallback(
    (addressId: string): DemoOrderSummary | null => {
      const selectedAddr = addresses.find((a) => a.id === addressId) || defaultAddress;
      if (!selectedAddr || cart.length === 0) return null;

      const orderItems = cart
        .map((item) => {
          const product = getProductById(item.productId);
          if (!product) return null;
          const color = product.colors.find((c) => c.id === item.colorId) || product.colors[0];
          return {
            productId: product.id,
            name: product.name,
            brandName: product.brandName,
            colorName: color.name,
            colorHex: color.hex,
            size: item.size,
            unitPrice: product.price,
            quantity: item.quantity,
            garmentStyle: product.garmentStyle,
            category: product.category,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      if (orderItems.length === 0) return null;
      const subtotal = orderItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

      const summary: DemoOrderSummary = {
        referenceNumber: `DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toLocaleString(locale === 'my' ? 'en-US' : 'en-US', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        items: orderItems,
        address: selectedAddr,
        subtotal,
        estimatedTotal: subtotal,
      };

      setLastDemoOrder(summary);
      setCart([]);
      navigate('/order-confirmation');
      return summary;
    },
    [addresses, cart, defaultAddress, locale, navigate]
  );

  // Support Chat Widget State (separate histories for AI & Human modes)
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMode, setChatMode] = useState<'ai' | 'human'>('ai');
  const [aiMessages, setAiMessages] = useState<ChatMessage[]>([]);
  const [humanMessages, setHumanMessages] = useState<ChatMessage[]>([]);

  const sendChatMessage = useCallback(
    (text: string, customBotReply?: { en: string; my: string }) => {
      const clean = text.trim();
      if (!clean) return;
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: clean,
        timestamp: now,
      };

      const targetMode = chatMode;
      if (targetMode === 'ai') {
        setAiMessages((prev) => [...prev, userMsg]);
      } else {
        setHumanMessages((prev) => [...prev, userMsg]);
      }

      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: customBotReply
            ? customBotReply[locale]
            : targetMode === 'ai'
              ? t('chat.fallbackReply', { text: clean })
              : t('chat.humanReply'),
          localizedContent: customBotReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        if (targetMode === 'ai') {
          setAiMessages((prev) => [...prev, botMsg]);
        } else {
          setHumanMessages((prev) => [...prev, botMsg]);
        }
      }, 350);
    },
    [chatMode, locale, t]
  );

  return (
    <AppStateContext.Provider
      value={{
        currentUrl,
        pathname,
        searchParams,
        navigate,
        user,
        pendingAction,
        setPendingAction,
        loginDemo,
        registerDemo,
        logoutDemo,
        updateProfileDemo,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        isWishlisted,
        toggleWishlist,
        addresses,
        defaultAddress,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        lastDemoOrder,
        placeDemoOrder,
        quickAddProductId,
        quickAddColorId,
        openQuickAdd,
        closeQuickAdd,
        chatOpen,
        setChatOpen,
        chatMode,
        setChatMode,
        aiMessages,
        humanMessages,
        sendChatMessage,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
