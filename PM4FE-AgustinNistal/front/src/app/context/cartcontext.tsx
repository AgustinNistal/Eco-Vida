"use client";

import {
  React,
  createContext,
  FC,
  useCallback,
  useState,
  useEffect,
  useContext,
} from "react";

type cartContextType = {
  cart: Partial<IProduct>[];
  total: number;
  priceTotal: () => number;
  addToCart: (product: Partial<IProduct>) => void;
  removeFromCart: (productId: number) => void;
  resetCart: () => void;
  isProductInCart: (productId?: number) => boolean;
};

const CART_LOCAL_STORAGE_KEY = "cart";
const CART_TOTAL_LOCAL_STORAGE_KEY = "cartTotal";

const CartContext = createContext<cartContextType | undefined>(undefined);

export const CartProvider: FC<{ children: React.ReactNode }> = ({
  children,
}) => {
const [cart, setCart] = useState<Partial<IProduct>[]>(() => {
  if (typeof window !== "undefined") {
    const storedCart = localStorage.getItem(CART_LOCAL_STORAGE_KEY);
    return storedCart ? JSON.parse(storedCart) : [];
  }
  return [];
});

const [total, setTotal] = useState<number>(() => {
  if (typeof window !== "undefined") {
    const storedTotal = localStorage.getItem(CART_TOTAL_LOCAL_STORAGE_KEY);
    return storedTotal ? JSON.parse(storedTotal) : 0;
  }
  return 0;
});


  const priceTotal = useCallback(() => {
    return cart.reduce((acc, item) => acc + (item.price || 0), 0);
  }, [cart]);

  const isProductInCart = useCallback((productId?: number) => {
    if (!productId) return false;
    return cart.some((product) => product.id === productId);
  }, [cart]);

  const addToCart = useCallback((product: Partial<IProduct>) => {
   console.log(" Producto recibido en addToCart:", product);
console.log(" Tipo:", typeof product);

    if (
      !product ||
      typeof product !== "object" ||
      !product.id ||
      isProductInCart(product.id)
    ) {
      console.warn("Producto inválido o ya agregado:", product);
      return;
    }

    console.log("Agregando al carrito:", product);
    setCart((prevCart) => [...prevCart, product]);
    setTotal((prevTotal) => prevTotal + 1);
  }, [isProductInCart]);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    setTotal((prevTotal) => Math.max(prevTotal - 1, 0));
  }, []);

  const resetCart = useCallback(() => {
    setCart([]);
    setTotal(0);
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_LOCAL_STORAGE_KEY, JSON.stringify(cart));
    localStorage.setItem(CART_TOTAL_LOCAL_STORAGE_KEY, JSON.stringify(total));
  }, [cart, total]);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_LOCAL_STORAGE_KEY);
      const storedTotal = localStorage.getItem(CART_TOTAL_LOCAL_STORAGE_KEY);

      setCart(storedCart ? JSON.parse(storedCart) : []);
      setTotal(storedTotal ? JSON.parse(storedTotal) : 0);
    } catch (e) {
      console.error("Error restaurando carrito desde localStorage:", e);
      setCart([]);
      setTotal(0);
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        priceTotal,
        addToCart,
        removeFromCart,
        resetCart,
        isProductInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext debe usarse dentro de un CartProvider");
  }
  return context;
};