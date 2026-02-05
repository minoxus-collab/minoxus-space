import { defineMiddleware } from "astro:middleware";
import { supabase } from "./lib/supabase";

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect } = context;
  
  // Xác định các vùng cần bảo vệ
  const isAdminPath = url.pathname.startsWith("/admin");
  const isLoginPage = url.pathname === "/admin/login";

  // Nếu người dùng cố vào /admin nhưng KHÔNG PHẢI trang login
  if (isAdminPath && !isLoginPage) {
    // 1. Lấy "thẻ thông hành" từ Cookie
    const accessToken = cookies.get("sb-access-token");
    const refreshToken = cookies.get("sb-refresh-token");

    // 2. Nếu không có thẻ, mời ra ngoài
    if (!accessToken || !refreshToken) {
      return redirect("/admin/login");
    }

    // 3. Nếu có thẻ, kiểm tra xem thẻ đó còn hạn hay không
    const { data, error } = await supabase.auth.setSession({
      access_token: accessToken.value,
      refresh_token: refreshToken.value,
    });

    // 4. Nếu thẻ giả hoặc hết hạn, xóa thẻ cũ và mời ra ngoài
    if (error || !data.session) {
      cookies.delete("sb-access-token", { path: "/" });
      cookies.delete("sb-refresh-token", { path: "/" });
      return redirect("/admin/login");
    }
  }

  // Nếu mọi thứ hợp lệ, cho phép đi tiếp
  return next();
});