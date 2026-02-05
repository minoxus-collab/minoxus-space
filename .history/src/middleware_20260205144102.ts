import { defineMiddleware } from "astro:middleware";
import { supabase } from "./lib/supabase";

export const onRequest = defineMiddleware(async (context, next) => {
  // 1. Phân tách các công cụ cần thiết từ context
  const { url, cookies, redirect } = context;
  
  const isAdminPath = url.pathname.startsWith("/admin");
  const isLoginPage = url.pathname === "/admin/login";

  // 2. Chỉ kiểm tra bảo mật nếu vào vùng /admin (trừ trang login)
  if (isAdminPath && !isLoginPage) {
    // Lấy token từ Cookies mà chúng ta đã lưu ở trang Login
    const accessToken = cookies.get("sb-access-token");
    const refreshToken = cookies.get("sb-refresh-token");

    // Nếu thiếu 1 trong 2 token, đá ngay về trang login
    if (!accessToken || !refreshToken) {
      return redirect("/admin/login");
    }

    // XÁC THỰC VỚI SUPABASE: Thiết lập session trên Server từ token trong Cookie
    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken.value,
      refresh_token: refreshToken.value,
    });

    // Nếu token sai, hết hạn hoặc có lỗi, xóa sạch cookie và đá ra
    if (error || !data.session) {
      cookies.delete("sb-access-token", { path: "/" });
      cookies.delete("sb-refresh-token", { path: "/" });
      return redirect("/admin/login");
    }
  }

  // Cho phép đi tiếp nếu là trang công khai hoặc đã đăng nhập thành công
  return next();
});