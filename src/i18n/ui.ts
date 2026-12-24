export const locales = ['en', 'ja', 'es'] as const;
export type Locale = (typeof locales)[number];
export type Text = Record<Locale, string>;

export const localeNames: Text = { en: 'English', ja: '日本語', es: 'Español' };

/** English lives at the root; other languages get a prefix (/ja/, /es/). */
export function path(locale: Locale, to = '') {
  return locale === 'en' ? `/${to}` : `/${locale}/${to}`;
}

export const localePaths = () =>
  locales.map((locale) => ({
    params: { lang: locale === 'en' ? undefined : locale },
    props: { locale },
  }));

export function price(locale: Locale, usd: number) {
  const tag = { en: 'en-US', ja: 'ja-JP', es: 'es-US' }[locale];
  return new Intl.NumberFormat(tag, { style: 'currency', currency: 'USD', currencyDisplay: 'code' }).format(usd);
}

const en = {
  siteDescription: 'Korean skincare explained by texture, from watery toners to rich balms.',
  skip: 'Skip to content',
  notice: 'Preview shop. The products shown are samples and cannot be ordered yet.',
  navShop: 'Shop all',
  navRoutine: 'Routine guide',
  language: 'Language',
  heroTitle: 'Korean skincare, from water to balm',
  heroText: 'Not sure what an essence or an ampoule is? Start with how you want it to feel.',
  startTitle: 'A simple place to start',
  startText: 'Four products that cover a full morning.',
  routineTitle: 'What goes on first',
  routineText: 'Korean routines run from thin to thick, so each layer can sink in. You do not need every step.',
  shopTitle: 'Shop all',
  step: 'Routine step',
  texture: 'Texture',
  sort: 'Sort by',
  all: 'All',
  sortRoutine: 'Routine order',
  sortLow: 'Price, low to high',
  sortHigh: 'Price, high to low',
  countOne: '1 product',
  countMany: '{n} products',
  empty: 'No products match both filters.',
  reset: 'Clear filters',
  howTo: 'How to use it',
  ingredient: 'Key ingredient',
  suits: 'Suits',
  size: 'Size',
  orderSoon: 'Ordering opens later',
  orderSoonText: 'This is a sample product. Checkout is still being built.',
  related: 'Same step, different texture',
  relatedFallback: 'Goes well with',
  notFound: 'This page does not exist',
  notFoundText: 'The link may be old or mistyped.',
};
export type UI = typeof en;

const ja: UI = {
  siteDescription: 'さらっとした化粧水から濃厚なバームまで、テクスチャーで選ぶ韓国スキンケア。',
  skip: '本文へ移動',
  notice: 'プレビュー公開中です。掲載商品はサンプルのため、まだご注文いただけません。',
  navShop: '商品一覧',
  navRoutine: 'お手入れの順番',
  language: '言語',
  heroTitle: '水からバームまで、韓国スキンケア',
  heroText: 'エッセンスとアンプルの違いがわからなくても大丈夫。好みの使い心地から選べます。',
  startTitle: 'はじめての方はここから',
  startText: '朝のお手入れがそろう4品です。',
  routineTitle: '塗る順番',
  routineText: '韓国のスキンケアは、軽いものから重いものへ重ねるのが基本です。すべてのステップをそろえる必要はありません。',
  shopTitle: '商品一覧',
  step: 'お手入れのステップ',
  texture: 'テクスチャー',
  sort: '並べ替え',
  all: 'すべて',
  sortRoutine: '使う順番',
  sortLow: '価格の安い順',
  sortHigh: '価格の高い順',
  countOne: '1件',
  countMany: '{n}件',
  empty: '条件に合う商品がありません。',
  reset: '絞り込みを解除',
  howTo: '使い方',
  ingredient: '主な成分',
  suits: 'おすすめの肌',
  size: '容量',
  orderSoon: 'ご注文は準備中です',
  orderSoonText: 'こちらはサンプル商品です。購入機能は現在準備しています。',
  related: '同じステップのほかの商品',
  relatedFallback: '一緒に使いたい商品',
  notFound: 'ページが見つかりません',
  notFoundText: 'リンクが古いか、URLが間違っている可能性があります。',
};

const es: UI = {
  siteDescription: 'Cuidado coreano de la piel según la textura, de tónicos ligeros a bálsamos densos.',
  skip: 'Ir al contenido',
  notice: 'Tienda en pruebas. Los productos son de muestra y aún no se pueden comprar.',
  navShop: 'Ver todo',
  navRoutine: 'Guía de rutina',
  language: 'Idioma',
  heroTitle: 'Cosmética coreana, del agua al bálsamo',
  heroText: '¿No sabes qué es una esencia o una ampolla? Empieza por la sensación que buscas.',
  startTitle: 'Un buen punto de partida',
  startText: 'Cuatro productos para una mañana completa.',
  routineTitle: 'Qué se aplica primero',
  routineText: 'La rutina coreana va de lo ligero a lo denso para que cada capa se absorba. No necesitas todos los pasos.',
  shopTitle: 'Todos los productos',
  step: 'Paso de la rutina',
  texture: 'Textura',
  sort: 'Ordenar por',
  all: 'Todo',
  sortRoutine: 'Orden de la rutina',
  sortLow: 'Precio: de menor a mayor',
  sortHigh: 'Precio: de mayor a menor',
  countOne: '1 producto',
  countMany: '{n} productos',
  empty: 'Ningún producto coincide con ambos filtros.',
  reset: 'Quitar filtros',
  howTo: 'Modo de uso',
  ingredient: 'Ingrediente principal',
  suits: 'Indicado para',
  size: 'Contenido',
  orderSoon: 'Compra disponible más adelante',
  orderSoonText: 'Es un producto de muestra. Todavía estamos preparando el pago.',
  related: 'Mismo paso, otra textura',
  relatedFallback: 'Combina bien con',
  notFound: 'Esta página no existe',
  notFoundText: 'Puede que el enlace sea antiguo o esté mal escrito.',
};

export const ui: Record<Locale, UI> = { en, ja, es };
