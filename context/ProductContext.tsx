import { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type Product = {
  id: string;
  name: string;
  price: number;
  imageUri?: string;
  createdAt: number;
};

export type ProductDraft = {
  name: string;
  price: number;
  imageUri?: string;
};

export type ProductActionResult =
  | { ok: true; product: Product }
  | { ok: false; error: string };

type ProductContextValue = {
  products: Product[];
  addProduct: (draft: ProductDraft) => ProductActionResult;
  removeProduct: (productId: string) => void;
  maxProducts: number;
  limitReached: boolean;
};

const MAX_PRODUCTS = 5;

const ProductContext = createContext<ProductContextValue | undefined>(undefined);

function generateId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const limitReached = products.length >= MAX_PRODUCTS;

  const addProduct = useCallback(
    (draft: ProductDraft): ProductActionResult => {
      const trimmedName = draft.name.trim();
      if (!trimmedName) {
        return { ok: false, error: 'Please provide a product name.' };
      }

      const numericPrice = Number(draft.price);
      if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
        return { ok: false, error: 'Price must be a positive number.' };
      }

      if (products.length >= MAX_PRODUCTS) {
        return {
          ok: false,
          error: `You can only upload ${MAX_PRODUCTS} products.`,
        };
      }

      const newProduct: Product = {
        id: generateId(),
        name: trimmedName,
        price: Number(numericPrice.toFixed(2)),
        imageUri: draft.imageUri,
        createdAt: Date.now(),
      };

      setProducts((prev) => [newProduct, ...prev]);

      return { ok: true, product: newProduct };
    },
    [products.length]
  );

  const removeProduct = useCallback((productId: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
  }, []);

  const value = useMemo(
    () => ({
      products,
      addProduct,
      removeProduct,
      maxProducts: MAX_PRODUCTS,
      limitReached,
    }),
    [products, addProduct, removeProduct, limitReached]
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }

  return context;
}

