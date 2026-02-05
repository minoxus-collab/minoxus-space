import { defineMiddleware } from "astro:middleware";
import { supabase } from "./lib/supabase";

export const onRequest = defineMiddleware(async (context, next) => {
  // 1. Kiểm tra xem URL có thuộc vùng cấm /admin không
  const isAdminPath = context.url.pathname.startsWith("/admin");
  const isLoginPage = context.url.pathname === "/admin/login";

  // 2. Nếu là trang admin và KHÔNG PHẢI trang login, hãy kiểm tra quyền
  if (isAdminPath && !isLoginPage) {
    const { data: { session } } = await supabase.auth.getSession();

    // Nếu không có session (chưa đăng nhập), đá về trang login ngay
    if (!session) {
      return context.redirect("/admin/login");
    }
  }

  // Cho phép đi tiếp nếu thỏa mãn điều kiện
  return next();
});