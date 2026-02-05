import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect } = context;
  
  // 1. Nếu không phải đường dẫn bắt đầu bằng /admin, cho đi tiếp luôn
  if (!url.pathname.startsWith("/admin")) return next();

  // 2. Nếu là trang Login, cũng cho đi tiếp luôn (để còn có chỗ mà nhập pass)
  if (url.pathname === "/admin/login") return next();

  // 3. Kiểm tra xem có Cookie "thẻ thông hành" không
  const hasToken = cookies.has("sb-access-token");

  // Nếu đéo có thẻ -> Đá về Login
  if (!hasToken) {
    return redirect("/admin/login");
  }

  // Có thẻ rồi thì cho vào thoải mái
  return next();
});