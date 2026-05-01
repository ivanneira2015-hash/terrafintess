import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { jwtVerify } from "jose"

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "terra-fitness-val-secret-key-2026")

const protectedRoutes = ["/dashboard", "/dashboard/admin"]
const authRoutes = ["/login", "/register"]

async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret, { clockTolerance: 60 })
    return payload as { userId: string; email: string; role: string; name: string }
  } catch {
    return null
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("token")?.value

  const isProtected = protectedRoutes.some((r) => pathname === r || pathname.startsWith(`${r}/`))
  const isAuth = authRoutes.some((r) => pathname === r)

  // Skip API routes and static files
  if (pathname.startsWith("/api") || pathname.startsWith("/_next") || pathname.includes(".")) {
    return NextResponse.next()
  }

  // Redirect unauthenticated from protected routes
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Check role for admin routes
  if (pathname.startsWith("/dashboard/admin") && token) {
    const payload = await verifyToken(token)
    if (!payload || payload.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url))
    }
  }

  // Redirect authenticated away from auth pages
  if (isAuth && token) {
    const payload = await verifyToken(token)
    if (payload) {
      const dest = payload.role === "admin" ? "/dashboard/admin" : "/dashboard"
      return NextResponse.redirect(new URL(dest, request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
