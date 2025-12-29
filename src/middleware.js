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
      // console.log(error);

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
      // console.log(error);

      return NextResponse.redirect(
        new URL("/dashboard?error=Stripe connection failed", req.url)
      );
    }
  }

  // Handle Stripe Payment Method Setup Return
  if (
    url.pathname === "/dashboard/billing" &&
    url.searchParams.get("success") === "true"
  ) {
    const sessionId = req.cookies.get("session_id")?.value;
    const accessToken = req.cookies.get("access_token")?.value;
    // Check if coming from Stripe Checkout
    if (sessionId) {
      try {
        const API_BASE_URL =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

        const res = await fetch(
          `${API_BASE_URL}/api/v1/portal/billing/payment-methods`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(accessToken
                ? { Authorization: `Bearer ${accessToken}` }
                : {}),
            },
            body: JSON.stringify({
              token: sessionId,
              make_default: true,
            }),
          }
        );

        if (res.ok) {
          const response = NextResponse.redirect(
            new URL("/dashboard/billing?payment_success=true", req.url)
          );
          response.cookies.delete("session_id");
          return response;
        } else {
          // API call failed
          response.cookies.delete("session_id");
          console.error("Failed to add payment method in middleware");
          return NextResponse.redirect(
            new URL("/dashboard/billing?error=payment_failed", req.url)
          );
        }
      } catch (error) {
        console.error("Middleware payment setup error:", error);
        const response = NextResponse.redirect(
          new URL("/dashboard/billing", req.url)
        );
        response.cookies.delete("session_id");
        return response;
      }
    }
  }

  return NextResponse.next();
}
export const config = {
  matcher: [
    "/signin",
    "/dashboard/billing",
    "/dashboard/:path*",
    "/verify-email",
    "/stripe/callback",
  ],
};
