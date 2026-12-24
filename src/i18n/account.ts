import type { Locale } from './ui';

const en = {
  account: 'Account',
  intro: 'Sign in or create an account. You need one to place an order.',
  google: 'Continue with Google',
  loading: 'Checking your account…',
  signedInAs: 'You are signed in as',
  signOut: 'Sign out',
  shop: 'Shop all',
  notReady: 'Google sign-in is not open yet. Please come back later.',
  failed: 'We could not sign you in. Please try again.',
  signOutFailed: 'We could not sign you out. Please try again.',
};
type AccountText = typeof en;

const ja: AccountText = {
  account: 'アカウント',
  intro: 'ログインまたは新規登録をしてください。ご注文にはアカウントが必要です。',
  google: 'Googleで続ける',
  loading: 'アカウントを確認しています…',
  signedInAs: 'ログイン中のアカウント',
  signOut: 'ログアウト',
  shop: '商品一覧',
  notReady: 'Googleログインは準備中です。しばらくしてからお試しください。',
  failed: 'ログインできませんでした。もう一度お試しください。',
  signOutFailed: 'ログアウトできませんでした。もう一度お試しください。',
};

const es: AccountText = {
  account: 'Cuenta',
  intro: 'Inicia sesión o crea una cuenta. La necesitas para hacer un pedido.',
  google: 'Continuar con Google',
  loading: 'Comprobando tu cuenta…',
  signedInAs: 'Has iniciado sesión como',
  signOut: 'Cerrar sesión',
  shop: 'Ver todo',
  notReady: 'El acceso con Google aún no está disponible. Vuelve más adelante.',
  failed: 'No hemos podido iniciar tu sesión. Inténtalo de nuevo.',
  signOutFailed: 'No hemos podido cerrar tu sesión. Inténtalo de nuevo.',
};

export const accountText: Record<Locale, AccountText> = { en, ja, es };
