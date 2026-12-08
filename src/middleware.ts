import { NextResponse, type NextRequest } from "next/server";

const MAIN_DOMAIN = "sabzfaraz.ir";

// فقط همین مسیرها روی دامنه‌ی ورسل باقی می‌مانند؛ بقیه به سایت اصلی می‌روند
const ALLOWED_PATHS = new Set(["/", "/badge-company", "/enamad-verify"]);

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!ALLOWED_PATHS.has(pathname)) {
    return NextResponse.redirect(`https://${MAIN_DOMAIN}${pathname}${search}`, 301);
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
