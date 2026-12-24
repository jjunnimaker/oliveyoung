import { createClient } from '@supabase/supabase-js';

// Both values are meant to be public: they only allow what the database
// policies allow. Never put a secret key (sb_secret_...) in this project.
const url = 'https://afsjrkovzmhjagqpolfr.supabase.co';
const publishableKey = 'sb_publishable_9kusKv45XLDB2kFvXE7vsg_oSYu58Kc';

export const supabase = createClient(url, publishableKey, { auth: { flowType: 'pkce' } });

/** Whether a sign-in method is switched on in the Supabase dashboard. */
export async function providerEnabled(provider: string): Promise<boolean> {
  const res = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: publishableKey } });
  if (!res.ok) throw new Error(`Auth settings: ${res.status}`);
  return (await res.json()).external?.[provider] === true;
}
