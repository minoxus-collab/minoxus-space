// src/middleware.ts
import type { MiddlewareResponseHandler } from "astro";
import { supabase } from "./lib/supabase";

export const onRequest: MiddlewareResponseHandler = async (context, next) => {
  const isAdminPath = context.url.pathname.startsWith("/admin");
  const isLoginPage = context.url.pathname === "/admin/login";

  if (isAdminPath && !isLoginPage) {
    const accessToken = context.cookies.get("sb-access-token");
    const refreshToken = context.cookies.get("sb-refresh-token");

    if (!accessToken || !refreshToken) {
      return context.redirect("/admin/login");
    }

    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken.value,
      refresh_token: refreshToken.value,
    });

    if (error || !data.session) {
      context.cookies.delete("sb-access-token", { path: "/" });
      context.cookies.delete("sb-refresh-token", { path: "/" });
      return context.redirect("/admin/login");
    }
  }

  return next();
};