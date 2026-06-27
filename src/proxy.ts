import { auth } from "./lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const path = req.nextUrl.pathname;
  const isAdmin  = path.startsWith("/admin");
  const isLogin  = path === "/admin/login";
  const isAuthed = !!req.auth;

  if (isAdmin && !isLogin && !isAuthed) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  if (isLogin && isAuthed) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }
});

export const config = { matcher: ["/admin/:path*"] };
