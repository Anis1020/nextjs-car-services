import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  console.log(req.nextUrl.pathname);

  const token = await getToken({
    req,
    secureCookie: process.env.NODE_ENV === "production" ? true : false,
  });

  if (!token) {
    return NextResponse.redirect(new URL("/authPage", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/my-bookings", "/my-bookings/:path*", "/checkout/:path*"],
};
