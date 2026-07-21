import { create } from "zustand";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (product: Omit<CartItem, "quantity">) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  add: (product) =>
    set((state) => ({
      items: [...state.items, { ...product, quantity: 1 }]
    })),
  clear: () => set({ items: [] })
}));
