import { defineMiddleware } from "astro:middleware";
import { supabase } from "./lib/supabase";

export const onRequest = defineMiddleware(async (context, next) => {
  const isAdminPath = context.url.pathname.startsWith("/admin");
  const isLoginPage = context.url.pathname === "/admin/login";

  if (isAdminPath && !isLoginPage) {
    // Lấy token từ Cookies (Supabase lưu dưới dạng sb-access-token)
    const accessToken = context.cookies.get("sb-access-token");
    const refreshToken = context.cookies.get("sb-refresh-token");

    if (!accessToken || !refreshToken) {
      return context.redirect("/admin/login");
    }

    // Xác thực token với Supabase
    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken.value,
      refresh_token: refreshToken.value,
    });

    if (error || !data.session) {
      // Nếu token lởm hoặc hết hạn, xóa cookie và đá ra
      context.cookies.delete("sb-access-token", { path: "/" });
      context.cookies.delete("sb-refresh-token", { path: "/" });
      return context.redirect("/admin/login");
    }
  }

  return next();
});