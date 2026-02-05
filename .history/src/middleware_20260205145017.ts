// src/middleware.ts
import { defineMiddleware } from "astro:middleware";
import { supabase } from "./lib/supabase";

export const onRequest = defineMiddleware(async (context, next) => {
  // 1. Phân tách công cụ
  const { url, cookies, redirect } = context;
  const isAdminPath = url.pathname.startsWith("/admin");
  const isLoginPage = url.pathname === "/admin/login";

  // 2. Kiểm tra bảo mật
  if (isAdminPath && !isLoginPage) {
    const accessToken = cookies.get("sb-access-token");
    const refreshToken = cookies.get("sb-refresh-token");

    if (!accessToken || !refreshToken) {
      return redirect("/admin/login");
    }

    // Xác thực Session trên Server
    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken.value,
      refresh_token: refreshToken.value,
    });

    if (error || !data.session) {
      cookies.delete("sb-access-token", { path: "/" });
      cookies.delete("sb-refresh-token", { path: "/" });
      return redirect("/admin/login");
    }
  }

  return next();
});