import router from "next/router";
import { NextRequest, NextResponse } from "next/server";

const privitePaths = ["/me"];
const publicPaths = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let sessionToken = request.cookies.get("sessionToken");
  console.log(pathname, sessionToken, "middleware");

  if (privitePaths.some((path) => pathname.startsWith(path)) && !sessionToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (publicPaths.some((path) => pathname.startsWith(path)) && sessionToken) {
    return NextResponse.redirect(new URL("/me", request.url));
  }
  return NextResponse.next();
}
export const config = {
  matcher: [...privitePaths, ...publicPaths],
};
