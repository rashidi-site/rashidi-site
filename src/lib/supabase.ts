import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error("Supabase environment configuration is missing.");
}

const recovering = window.location.pathname === "/admin/reset-password";
export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey,
  {
    auth: {
      persistSession: !recovering,
      autoRefreshToken: !recovering,
      detectSessionInUrl: recovering,
      ...(recovering ? { storageKey: "admin-recovery" } : {}),
    },
  }
);

// Register before lazy routes load. A pre-existing login cannot authorize recovery.
export const recoveryUser = recovering ? new Promise<string | null>((resolve) => {
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      resolve(session?.user.app_metadata.role === "admin" ? session.user.id : null);
    }
  });
  window.setTimeout(() => resolve(null), 15000);
}) : Promise.resolve(null);
