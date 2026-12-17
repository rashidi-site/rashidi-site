import { useLanguage } from '../context/useLanguage';
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabase";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const { t, language } = useLanguage();
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setAuthenticated(session?.user.app_metadata?.role === "admin");
      setLoading(false);
    };

    void checkSession();

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthenticated(session?.user.app_metadata?.role === "admin");
      setLoading(false);
    });

    return () => subscription.subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p>Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/admin" replace />;
  }

  return <div className="admin-area">
    {pathname !== "/admin/dashboard" && <div className="mx-auto max-w-7xl px-5 pt-24"><Link to="/admin/dashboard" className="inline-flex min-h-11 items-center text-amber-400">{language === "ur" || language === "rhg" ? "→" : "←"} {t("Admin Dashboard")}</Link></div>}
    {children}
  </div>;
}
