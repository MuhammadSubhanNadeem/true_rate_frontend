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
    // handling connect Stripe
    // console.log(url);
    // console.log(req);
    
    // if(url.pathname === "/dashboard/stripe/connect") {
    //   console.log(req);
    // }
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

  return NextResponse.next();
}
export const config = {
  matcher: ["/verify-email"],
  matcher: ["/signin"],
  matcher: ["/dashboard"],
};
