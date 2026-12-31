import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AUTH_ROUTES = ["/auth/signin", "/auth/signup"];

export async function proxy(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  });

  const { pathname } = request.nextUrl;
  const isAuthPage = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isAuthPage) {
    if (token) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (token) {
    return NextResponse.next();
  }

  const signInUrl = new URL("/auth/signin", request.url);
  signInUrl.searchParams.set("callbackUrl", pathname);
  return NextResponse.redirect(signInUrl);
}

export const config = {
  matcher: [
    "/cart",
    "/cart/:path*",
    "/allorders",
    "/allorders/:path*",
    "/products",
    "/products/:path*",
    "/categories",
    "/categories/:path*",
    "/brands",
    "/brands/:path*",
    "/wishlist",
    "/wishlist/:path*",
    "/address",
    "/address/:path*",
    "/profile",
    "/profile/:path*",
    "/subcategories",
    "/subcategories/:path*",
    "/reviews",
    "/reviews/:path*",
    "/auth/signin",
    "/auth/signin/:path*",
    "/auth/signup",
    "/auth/signup/:path*",
  ],
};
