import { NextResponse } from "next/server";
import { verifyEmail } from "./api/account";

export async function middleware(req) {
  const url = req.nextUrl;
  //check is login
  if (url.pathname === "/signin") {
    let isSignin = req.cookies.get("isSignin")?.value;

    if (isSignin) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }
  // Dashboard
  if (url.pathname.startsWith("/dashboard")) {
    let isSignin = req.cookies.get("isSignin")?.value;
    if (!isSignin) {
      return NextResponse.redirect(new URL("/signin", req.url));
    }
  }
  // Match only this route
  if (url.pathname === "/verify-email") {
    const token = url.searchParams.get("token");

    if (!token) {
      return NextResponse.redirect(new URL("/signup", req.url));
    }

    try {
      const data = await verifyEmail({ token });
      if (data?.email_verified) {
        // redirect to success page
        return NextResponse.redirect(new URL("/signin", req.url));
      } else {
        // redirect to failure page
        return NextResponse.redirect(new URL("/signup", req.url));
      }
    } catch (error) {
      console.log(error);

      return NextResponse.redirect(new URL("/server-error", req.url));
    }
  }
  if (url.pathname === "/stripe/callback") {
    let stripeAccountId = req.cookies.get("stripe_account_id")?.value;
    let accessToken = req.cookies.get("access_token")?.value;

    if (!stripeAccountId) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    try {
      const API_BASE_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${API_BASE_URL}/api/v1/account/stripe/connect`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          authorization_code: stripeAccountId,
          state: null,
        }),
      });

      const data = await res.json();

      if (data?.connected) {
        return NextResponse.redirect(
          new URL("/dashboard?success=stripeconnected", req.url)
        );
      } else {
        return NextResponse.redirect(
          new URL("/dashboard?error=Stripe connection failed", req.url)
        );
      }
    } catch (error) {
      console.log(error);

      return NextResponse.redirect(
        new URL("/dashboard?error=Stripe connection failed", req.url)
      );
    }
  }

  return NextResponse.next();
}
export const config = {
  matcher: [
    "/signin",
    "/dashboard/:path*",
    "/verify-email",
    "/stripe/callback",
  ],
};
