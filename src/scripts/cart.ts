// The cart lives in the visitor's browser and holds only product slugs and
// quantities. Prices always come from the catalog; checkout must look them up
// again on the server and never trust an amount sent by the browser.
const KEY = 'seoul-dew-cart';
export const MAX_QTY = 10;
export type Cart = Record<string, number>;

export function readCart(): Cart {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([, n]) => Number.isInteger(n) && n >= 1 && n <= MAX_QTY),
    );
  } catch {
    return {};
  }
}

/** Sets a quantity (0 removes). Returns false if the browser refuses to save. */
export function setQty(slug: string, qty: number): boolean {
  const cart = readCart();
  if (qty > 0) cart[slug] = Math.min(qty, MAX_QTY);
  else delete cart[slug];
  try {
    localStorage.setItem(KEY, JSON.stringify(cart));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event('cart-change'));
  return true;
}

/** Runs now, and again whenever the cart changes here or in another tab. */
export function onCart(render: (cart: Cart) => void) {
  const run = () => render(readCart());
  window.addEventListener('cart-change', run);
  window.addEventListener('storage', run);
  window.addEventListener('pageshow', run);
  run();
}
