export const GUEST_CART_KEY = "cart";

export interface GuestCartItem {
  productId: string;
  quantity: number;
}

export const getGuestCart = (): GuestCartItem[] => {
  if (typeof window === "undefined") return [];
  const cart = localStorage.getItem(GUEST_CART_KEY);
  return cart ? JSON.parse(cart) : [];
};

export const saveGuestCart = (cart: GuestCartItem[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(cart));
  // Dispatch custom event to notify other components (e.g., Header)
  window.dispatchEvent(new Event("guestCartUpdated"));
};

export const addToGuestCart = (productId: string, quantity: number = 1) => {
  const cart = getGuestCart();
  const existingItem = cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  saveGuestCart(cart);
};

export const updateGuestCartItem = (productId: string, quantity: number) => {
  const cart = getGuestCart();
  const existingItem = cart.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity = quantity;
    saveGuestCart(cart);
  }
};

export const removeGuestCartItem = (productId: string) => {
  const cart = getGuestCart();
  const newCart = cart.filter((item) => item.productId !== productId);
  saveGuestCart(newCart);
};

export const clearGuestCart = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(GUEST_CART_KEY);
  window.dispatchEvent(new Event("guestCartUpdated"));
};
