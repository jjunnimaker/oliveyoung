import type { Locale } from './ui';

const en = {
  cart: 'Cart',
  add: 'Add to cart',
  added: 'Added. You have {n} of these in your cart.',
  limit: 'You can add up to {n} of each product.',
  view: 'View cart',
  sample: 'This is a sample product. You can try the cart, but checkout is still being built.',
  empty: 'Your cart is empty.',
  browse: 'Shop all',
  quantity: 'Quantity',
  remove: 'Remove',
  removed: '{name} was removed.',
  subtotal: 'Subtotal',
  shipping: 'Shipping and taxes are not included.',
  soon: 'Checkout opens later',
  notSaved: 'Your browser is blocking storage, so the cart cannot be saved.',
};
type CartText = typeof en;

const ja: CartText = {
  cart: 'カート',
  add: 'カートに入れる',
  added: 'カートに入れました（この商品は現在{n}点）。',
  limit: '同じ商品は{n}点まで追加できます。',
  view: 'カートを見る',
  sample: 'こちらはサンプル商品です。カートはお試しいただけますが、購入機能は準備中です。',
  empty: 'カートに商品がありません。',
  browse: '商品一覧',
  quantity: '数量',
  remove: '削除',
  removed: '{name}を削除しました。',
  subtotal: '小計',
  shipping: '送料と税金は含まれていません。',
  soon: 'ご購入は準備中です',
  notSaved: 'ブラウザの設定により、カートを保存できません。',
};

const es: CartText = {
  cart: 'Carrito',
  add: 'Añadir al carrito',
  added: 'Añadido. Tienes {n} en el carrito.',
  limit: 'Puedes añadir hasta {n} unidades de cada producto.',
  view: 'Ver carrito',
  sample: 'Es un producto de muestra. Puedes probar el carrito, pero todavía estamos preparando el pago.',
  empty: 'Tu carrito está vacío.',
  browse: 'Ver todo',
  quantity: 'Cantidad',
  remove: 'Quitar',
  removed: 'Se ha quitado {name}.',
  subtotal: 'Subtotal',
  shipping: 'No incluye envío ni impuestos.',
  soon: 'Compra disponible más adelante',
  notSaved: 'Tu navegador bloquea el almacenamiento y no se puede guardar el carrito.',
};

export const cartText: Record<Locale, CartText> = { en, ja, es };
