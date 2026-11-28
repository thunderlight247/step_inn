"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { productMap, type DepartmentId, type Product } from "@/data/products";
import type { CheckoutDetails } from "@/lib/whatsapp";

// Local Storage acts as the store's "server" (same approach as GrocerGo).
const CART_KEY = "stepinn:cart";
const CHECKOUT_KEY = "stepinn:checkout";

export type CartEntry = { id: string; quantity: number };
export type CartLine = { product: Product; quantity: number };
export type SnackbarSeverity = "success" | "error" | "info";
export type ActiveDepartment = DepartmentId | "all";

const defaultCheckout: CheckoutDetails = {
  fulfillment: "pickup",
  payment: "cash-nfc",
  name: "",
  phone: "",
  landmark: "",
  note: "",
};

type AppContextValue = {
  hydrated: boolean;
  // cart
  cart: CartEntry[];
  cartLines: CartLine[];
  totalItems: number;
  subtotal: number;
  addToCart: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  getQuantity: (id: string) => number;
  // drawer
  cartDrawerOn: boolean;
  setCartDrawerOn: (value: boolean) => void;
  // "added to cart" pop-up
  addedPopUp: boolean;
  addedItemName: string;
  closeAddedPopUp: () => void;
  // snackbar
  snackbar: { open: boolean; text: string; severity: SnackbarSeverity };
  showSnackbar: (text: string, severity?: SnackbarSeverity) => void;
  closeSnackbar: () => void;
  // catalog filters
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  activeDepartment: ActiveDepartment;
  setActiveDepartment: (value: ActiveDepartment) => void;
  // checkout preferences
  checkout: CheckoutDetails;
  updateCheckout: (patch: Partial<CheckoutDetails>) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside <AppContextProvider>");
  return ctx;
}

function readStorage<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — cart still works for this visit */
  }
}

export default function AppContextProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [checkout, setCheckout] = useState<CheckoutDetails>(defaultCheckout);
  const [cartDrawerOn, setCartDrawerOn] = useState(false);
  const [addedPopUp, setAddedPopUp] = useState(false);
  const [addedItemName, setAddedItemName] = useState("");
  const [snackbar, setSnackbar] = useState<AppContextValue["snackbar"]>({
    open: false,
    text: "",
    severity: "success",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [activeDepartment, setActiveDepartment] = useState<ActiveDepartment>("all");
  const popUpTimer = useRef<number | null>(null);

  // Load persisted cart + checkout preferences once on mount
  useEffect(() => {
    const storedCart = readStorage<CartEntry[]>(CART_KEY);
    if (Array.isArray(storedCart)) {
      setCart(
        storedCart.filter(
          (e) =>
            e &&
            typeof e.id === "string" &&
            productMap[e.id] &&
            Number.isInteger(e.quantity) &&
            e.quantity > 0,
        ),
      );
    }
    const storedCheckout = readStorage<Partial<CheckoutDetails>>(CHECKOUT_KEY);
    if (storedCheckout && typeof storedCheckout === "object") {
      setCheckout((prev) => ({ ...prev, ...storedCheckout, note: "" }));
    }
    setHydrated(true);
  }, []);

  // Persist after hydration
  useEffect(() => {
    if (hydrated) writeStorage(CART_KEY, cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const { note: _note, ...persisted } = checkout;
    writeStorage(CHECKOUT_KEY, persisted);
  }, [checkout, hydrated]);

  // Keep carts in sync across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== CART_KEY || !e.newValue) return;
      try {
        const next = JSON.parse(e.newValue) as CartEntry[];
        if (Array.isArray(next)) setCart(next.filter((x) => productMap[x.id]));
      } catch {
        /* ignore malformed */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(
    () => () => {
      if (popUpTimer.current) window.clearTimeout(popUpTimer.current);
    },
    [],
  );

  const addToCart = useCallback((id: string, quantity = 1) => {
    const product = productMap[id];
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((e) => e.id === id);
      if (existing) {
        return prev.map((e) =>
          e.id === id ? { ...e, quantity: Math.min(99, e.quantity + quantity) } : e,
        );
      }
      return [...prev, { id, quantity }];
    });
    setAddedItemName(product.name);
    setAddedPopUp(true);
    if (popUpTimer.current) window.clearTimeout(popUpTimer.current);
    popUpTimer.current = window.setTimeout(() => setAddedPopUp(false), 3000);
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((e) => e.id !== id)
        : prev.map((e) => (e.id === id ? { ...e, quantity: Math.min(99, quantity) } : e)),
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const getQuantity = useCallback(
    (id: string) => cart.find((e) => e.id === id)?.quantity ?? 0,
    [cart],
  );

  const closeAddedPopUp = useCallback(() => {
    if (popUpTimer.current) window.clearTimeout(popUpTimer.current);
    setAddedPopUp(false);
  }, []);

  const showSnackbar = useCallback((text: string, severity: SnackbarSeverity = "success") => {
    setSnackbar({ open: true, text, severity });
  }, []);

  const closeSnackbar = useCallback(() => setSnackbar((s) => ({ ...s, open: false })), []);

  const updateCheckout = useCallback((patch: Partial<CheckoutDetails>) => {
    setCheckout((prev) => ({ ...prev, ...patch }));
  }, []);

  const cartLines = useMemo<CartLine[]>(
    () =>
      cart
        .map((e) => ({ product: productMap[e.id], quantity: e.quantity }))
        .filter((l): l is CartLine => Boolean(l.product)),
    [cart],
  );

  const totalItems = useMemo(() => cart.reduce((sum, e) => sum + e.quantity, 0), [cart]);
  const subtotal = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
    [cartLines],
  );

  const value: AppContextValue = {
    hydrated,
    cart,
    cartLines,
    totalItems,
    subtotal,
    addToCart,
    setQuantity,
    removeFromCart,
    clearCart,
    getQuantity,
    cartDrawerOn,
    setCartDrawerOn,
    addedPopUp,
    addedItemName,
    closeAddedPopUp,
    snackbar,
    showSnackbar,
    closeSnackbar,
    searchTerm,
    setSearchTerm,
    activeDepartment,
    setActiveDepartment,
    checkout,
    updateCheckout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
