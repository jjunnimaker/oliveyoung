import type { Text } from '../i18n/ui';

export type TextureId = 'water' | 'gel' | 'lotion' | 'cream' | 'balm';
export type StepId = 'cleanse' | 'tone' | 'treat' | 'moisturize' | 'protect';
export type PackageShape = 'bottle' | 'dropper' | 'pump' | 'tube' | 'jar' | 'stick';

/** Thinnest to thickest. */
export const textures: { id: TextureId; name: Text; feel: Text }[] = [
  { id: 'water', name: { en: 'Water', ja: 'ウォーター', es: 'Agua' }, feel: { en: 'Thin and splashy. Gone in seconds.', ja: 'さらさらで、すぐになじむ。', es: 'Muy ligera. Se absorbe en segundos.' } },
  { id: 'gel', name: { en: 'Gel', ja: 'ジェル', es: 'Gel' }, feel: { en: 'Bouncy and cool, no oily feel.', ja: 'ぷるんと冷たく、べたつかない。', es: 'Fresca y elástica, sin sensación grasa.' } },
  { id: 'lotion', name: { en: 'Lotion', ja: 'ミルク', es: 'Loción' }, feel: { en: 'Milky and light. Spreads easily.', ja: '軽い乳液状で、よくのびる。', es: 'Lechosa y ligera. Se extiende fácil.' } },
  { id: 'cream', name: { en: 'Cream', ja: 'クリーム', es: 'Crema' }, feel: { en: 'Soft and cushiony. Stays a while.', ja: 'ふんわりと肌を包み込む。', es: 'Suave y mullida. Dura más en la piel.' } },
  { id: 'balm', name: { en: 'Balm', ja: 'バーム', es: 'Bálsamo' }, feel: { en: 'Solid until it melts on you.', ja: '固形が体温でとろける。', es: 'Sólida hasta que se funde en la piel.' } },
];

/** In the order they are applied. */
export const steps: { id: StepId; name: Text; why: Text }[] = [
  { id: 'cleanse', name: { en: 'Cleanse', ja: '洗う', es: 'Limpiar' }, why: { en: 'Wash off sunscreen, makeup and the day.', ja: '日焼け止めやメイク、一日の汚れを落とします。', es: 'Retira protector solar, maquillaje y suciedad.' } },
  { id: 'tone', name: { en: 'Tone', ja: '整える', es: 'Tonificar' }, why: { en: 'A light, watery layer on damp skin.', ja: '洗顔後の肌を、水分で軽く整えます。', es: 'Una capa ligera y acuosa sobre la piel húmeda.' } },
  { id: 'treat', name: { en: 'Treat', ja: '集中ケア', es: 'Tratar' }, why: { en: 'Essences and ampoules: small, concentrated layers.', ja: 'エッセンスやアンプルなど、濃縮ケアを少量重ねます。', es: 'Esencias y ampollas: capas pequeñas y concentradas.' } },
  { id: 'moisturize', name: { en: 'Moisturize', ja: 'うるおす', es: 'Hidratar' }, why: { en: 'Hold the lighter layers in.', ja: '重ねたうるおいを閉じ込めます。', es: 'Mantiene en la piel las capas anteriores.' } },
  { id: 'protect', name: { en: 'Protect', ja: '守る', es: 'Proteger' }, why: { en: 'Sunscreen, last, every morning.', ja: '毎朝、最後に日焼け止めを塗ります。', es: 'Protector solar, al final, cada mañana.' } },
];

export interface Product {
  slug: string;
  name: Text;
  summary: Text;
  howTo: Text;
  ingredient: Text;
  suits: Text;
  size: string;
  priceUsd: number;
  step: StepId;
  texture: TextureId;
  shape: PackageShape;
  /** Package color */
  color: string;
}

const suits = {
  all: { en: 'All skin types', ja: 'すべての肌', es: 'Todo tipo de piel' },
  dry: { en: 'Dry skin', ja: '乾燥肌', es: 'Piel seca' },
  oily: { en: 'Oily and combination skin', ja: '脂性肌・混合肌', es: 'Piel grasa y mixta' },
  normal: { en: 'Normal and combination skin', ja: '普通肌・混合肌', es: 'Piel normal y mixta' },
} satisfies Record<string, Text>;

/** Fictional sample products. Stage 2 replaces this list with a Supabase table. */
export const products: Product[] = [
  {
    slug: 'camellia-cleansing-balm', step: 'cleanse', texture: 'balm', shape: 'jar', color: '#C9486F', priceUsd: 22, size: '90 g', suits: suits.all,
    name: { en: 'Camellia Cleansing Balm', ja: 'カメリア クレンジングバーム', es: 'Bálsamo limpiador de camelia' },
    summary: { en: 'A solid balm that turns to oil in your hands and lifts off makeup and sunscreen.', ja: '手のひらでオイルに変わり、メイクや日焼け止めをするりと落とす固形バーム。', es: 'Un bálsamo sólido que se vuelve aceite en las manos y retira maquillaje y protector solar.' },
    howTo: { en: 'Massage a small scoop onto dry skin, add water until it turns milky, then rinse.', ja: '乾いた肌に少量をなじませ、水を加えて白く乳化させてから洗い流します。', es: 'Masajea una pequeña cantidad sobre la piel seca, añade agua hasta que se vuelva lechoso y aclara.' },
    ingredient: { en: 'Camellia seed oil', ja: 'ツバキ種子油', es: 'Aceite de semilla de camelia' },
  },
  {
    slug: 'green-tea-gel-cleanser', step: 'cleanse', texture: 'gel', shape: 'tube', color: '#6E9B62', priceUsd: 14, size: '150 ml', suits: suits.oily,
    name: { en: 'Green Tea Gel Cleanser', ja: 'グリーンティー ジェルクレンザー', es: 'Gel limpiador de té verde' },
    summary: { en: 'A clear gel with a soft lather that rinses clean without a tight feeling.', ja: 'やわらかな泡立ちで、つっぱらずにすっきり洗える透明ジェル。', es: 'Un gel transparente de espuma suave que limpia sin dejar tirantez.' },
    howTo: { en: 'Lather with water, massage for 30 seconds, then rinse.', ja: '水を加えて泡立て、30秒ほどやさしくなじませて洗い流します。', es: 'Haz espuma con agua, masajea 30 segundos y aclara.' },
    ingredient: { en: 'Green tea leaf extract', ja: 'チャ葉エキス', es: 'Extracto de hoja de té verde' },
  },
  {
    slug: 'rice-water-toner', step: 'tone', texture: 'water', shape: 'bottle', color: '#D9D3BE', priceUsd: 18, size: '200 ml', suits: suits.all,
    name: { en: 'Rice Water Toner', ja: 'ライスウォーター トナー', es: 'Tónico de agua de arroz' },
    summary: { en: 'A cloudy, weightless toner made to be patted on right after washing.', ja: '洗顔後すぐに、手でなじませて使う軽い白濁トナー。', es: 'Un tónico turbio y ligero para aplicar con toques justo después de lavar la cara.' },
    howTo: { en: 'Shake, pour a little into your palms and pat onto damp skin.', ja: 'よく振って手のひらに取り、湿った肌に軽く押さえるようになじませます。', es: 'Agita, vierte un poco en las palmas y aplica con toques sobre la piel húmeda.' },
    ingredient: { en: 'Rice extract', ja: 'コメエキス', es: 'Extracto de arroz' },
  },
  {
    slug: 'mugwort-first-essence', step: 'treat', texture: 'water', shape: 'bottle', color: '#4F7466', priceUsd: 26, size: '120 ml', suits: suits.all,
    name: { en: 'Mugwort First Essence', ja: 'ヨモギ ファーストエッセンス', es: 'Primera esencia de artemisa' },
    summary: { en: 'Between a toner and a serum: watery, with an earthy herbal scent.', ja: '化粧水と美容液の中間。さらっとした感触と、ヨモギの落ち着いた香り。', es: 'Entre un tónico y un sérum: acuosa y con aroma herbal.' },
    howTo: { en: 'After toner, press two or three drops into your face with your palms.', ja: 'トナーのあと、2〜3滴を手のひらで顔全体に押さえるようになじませます。', es: 'Después del tónico, presiona dos o tres gotas sobre el rostro con las palmas.' },
    ingredient: { en: 'Mugwort extract', ja: 'ヨモギ葉エキス', es: 'Extracto de artemisa' },
  },
  {
    slug: 'red-ginseng-ampoule', step: 'treat', texture: 'gel', shape: 'dropper', color: '#A8452F', priceUsd: 34, size: '30 ml', suits: suits.dry,
    name: { en: 'Red Ginseng Ampoule', ja: '紅参 アンプル', es: 'Ampolla de ginseng rojo' },
    summary: { en: 'An ampoule is a more concentrated serum. This one is slippery, springy and amber.', ja: 'アンプルは、より濃縮された美容液のこと。とろりと弾力のある琥珀色です。', es: 'Una ampolla es un sérum más concentrado. Esta es sedosa, elástica y de color ámbar.' },
    howTo: { en: 'Use three drops in the evening, before cream.', ja: '夜、クリームの前に3滴使います。', es: 'Usa tres gotas por la noche, antes de la crema.' },
    ingredient: { en: 'Red ginseng extract', ja: '紅参エキス', es: 'Extracto de ginseng rojo' },
  },
  {
    slug: 'jeju-tangerine-serum', step: 'treat', texture: 'lotion', shape: 'dropper', color: '#E08A2E', priceUsd: 28, size: '40 ml', suits: suits.normal,
    name: { en: 'Jeju Tangerine Serum', ja: '済州みかん セラム', es: 'Sérum de mandarina de Jeju' },
    summary: { en: 'A milky serum with a fresh peel scent that leaves skin looking glossy.', ja: 'みかんの皮のさわやかな香り。つやのある肌に見せる乳液状セラム。', es: 'Un sérum lechoso con aroma a piel de mandarina que deja un acabado luminoso.' },
    howTo: { en: 'Smooth a few drops over your face after toner or essence.', ja: 'トナーやエッセンスのあと、数滴を顔全体にのばします。', es: 'Extiende unas gotas por el rostro después del tónico o la esencia.' },
    ingredient: { en: 'Tangerine peel extract', ja: 'マンダリンオレンジ果皮エキス', es: 'Extracto de piel de mandarina' },
  },
  {
    slug: 'centella-gel-moisturizer', step: 'moisturize', texture: 'gel', shape: 'tube', color: '#8DBDA6', priceUsd: 17, size: '100 ml', suits: suits.oily,
    name: { en: 'Centella Gel Moisturizer', ja: 'シカ ジェルモイスチャライザー', es: 'Gel hidratante de centella' },
    summary: { en: 'Cool, clear moisture for warm days and skin that dislikes heavy cream.', ja: '暑い日や、重いクリームが苦手な肌に。ひんやりした透明ジェル。', es: 'Hidratación fresca y transparente para días de calor y pieles que no toleran cremas densas.' },
    howTo: { en: 'Spread a thin layer over your face. Add a second where you feel dry.', ja: '顔全体に薄くのばし、乾燥が気になる部分には重ねづけします。', es: 'Extiende una capa fina. Añade otra donde notes sequedad.' },
    ingredient: { en: 'Centella asiatica extract', ja: 'ツボクサエキス', es: 'Extracto de centella asiática' },
  },
  {
    slug: 'barley-daily-lotion', step: 'moisturize', texture: 'lotion', shape: 'pump', color: '#C6A868', priceUsd: 24, size: '150 ml', suits: suits.normal,
    name: { en: 'Barley Daily Lotion', ja: '大麦 デイリーローション', es: 'Loción diaria de cebada' },
    summary: { en: 'An everyday face lotion that sits well under sunscreen and makeup.', ja: '日焼け止めやメイクの下にもなじむ、毎日使いの乳液。', es: 'Una loción facial de diario que funciona bien bajo el protector solar y el maquillaje.' },
    howTo: { en: 'Use one or two pumps, morning and evening.', ja: '朝晩、1〜2プッシュを顔全体になじませます。', es: 'Aplica una o dos dosis por la mañana y por la noche.' },
    ingredient: { en: 'Barley seed extract', ja: 'オオムギ種子エキス', es: 'Extracto de semilla de cebada' },
  },
  {
    slug: 'black-bean-night-cream', step: 'moisturize', texture: 'cream', shape: 'jar', color: '#4B4662', priceUsd: 32, size: '50 ml', suits: suits.dry,
    name: { en: 'Black Bean Night Cream', ja: '黒豆 ナイトクリーム', es: 'Crema de noche de soja negra' },
    summary: { en: 'A thick, soft cream for the last step before bed.', ja: '寝る前の最後に塗る、こっくりとやわらかなクリーム。', es: 'Una crema densa y suave para el último paso antes de dormir.' },
    howTo: { en: 'Warm a small amount between your fingers and press it on.', ja: '少量を指先で温め、押さえるようになじませます。', es: 'Calienta una pequeña cantidad entre los dedos y aplícala con presión suave.' },
    ingredient: { en: 'Black soybean extract', ja: '黒ダイズエキス', es: 'Extracto de soja negra' },
  },
  {
    slug: 'pine-barrier-cream', step: 'moisturize', texture: 'cream', shape: 'tube', color: '#37644F', priceUsd: 27, size: '80 ml', suits: suits.dry,
    name: { en: 'Pine Barrier Cream', ja: 'パイン バリアクリーム', es: 'Crema barrera de pino' },
    summary: { en: 'A plain, unscented cream for cold wind and heated rooms.', ja: '冷たい風や暖房の乾燥に備える、香りのないシンプルなクリーム。', es: 'Una crema sencilla y sin perfume para el viento frío y la calefacción.' },
    howTo: { en: 'Apply last in the evening, or any time skin feels dry.', ja: '夜のお手入れの最後、または乾燥を感じたときに塗ります。', es: 'Aplícala al final de la noche o cuando notes la piel seca.' },
    ingredient: { en: 'Pine leaf extract', ja: 'マツ葉エキス', es: 'Extracto de hoja de pino' },
  },
  {
    slug: 'plum-lip-balm', step: 'moisturize', texture: 'balm', shape: 'stick', color: '#86385F', priceUsd: 9, size: '3.5 g', suits: suits.all,
    name: { en: 'Plum Lip Balm', ja: 'プラム リップバーム', es: 'Bálsamo labial de ciruela' },
    summary: { en: 'A sheer plum tint in a balm that softens as you glide it on.', ja: 'すべらせるとやわらかくとろける、ほんのりプラム色のリップ。', es: 'Un toque translúcido de color ciruela que se ablanda al deslizarlo.' },
    howTo: { en: 'Swipe on bare lips and reapply as needed.', ja: '素の唇に直接塗り、必要に応じて塗り直します。', es: 'Aplícalo sobre los labios limpios y repite cuando haga falta.' },
    ingredient: { en: 'Plum seed oil', ja: 'プラム種子油', es: 'Aceite de semilla de ciruela' },
  },
  {
    slug: 'rice-milk-sun-cream', step: 'protect', texture: 'lotion', shape: 'tube', color: '#E3B94F', priceUsd: 20, size: '50 ml', suits: suits.all,
    name: { en: 'Rice Milk Sun Cream', ja: 'ライスミルク サンクリーム', es: 'Crema solar de leche de arroz' },
    summary: { en: 'A light daily sunscreen that feels like a lotion.', ja: '乳液のように軽い、毎日使いの日焼け止め。', es: 'Un protector solar ligero de diario que se siente como una loción.' },
    howTo: { en: 'Apply generously as your last morning step. Reapply through the day.', ja: '朝のお手入れの最後にたっぷり塗り、日中もこまめに塗り直します。', es: 'Aplica una cantidad generosa al final de la rutina de mañana y repite durante el día.' },
    ingredient: { en: 'Rice bran extract', ja: 'コメヌカエキス', es: 'Extracto de salvado de arroz' },
  },
];

export const starterSlugs = ['green-tea-gel-cleanser', 'rice-water-toner', 'barley-daily-lotion', 'rice-milk-sun-cream'];

export const textureName = (id: TextureId) => textures.find((t) => t.id === id)!.name;
export const stepName = (id: StepId) => steps.find((s) => s.id === id)!.name;
