import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
type UserRole = "ADMIN" | "DOCTOR" | "PATENT";

type RouteConfig = {
  exact: string[];
  patterns: RegExp[];
};

const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

const commonProtectedRoutes: RouteConfig = {
  exact: ["/my-profile", "/settings"],
  patterns: [],
};

const doctorProtectedRoutes: RouteConfig = {
  exact: [],
  patterns: [/^\/doctor/],
};

const adminProtectedRoutes: RouteConfig = {
  exact: [],
  patterns: [/^\/admin/],
};

const PATENTProtectedRoutes: RouteConfig = {
  exact: [],
  patterns: [/^\/dashboard/],
};

const isAuthRoute = (pathname: string) => {
  return authRoutes.includes(pathname);
};

const isRouteMatch = (pathname: string, routesArray: RouteConfig) => {
  if (routesArray.exact.includes(pathname)) return true;
  return routesArray.patterns.some((pattern) => pattern.test(pathname));
};

export const getRouteOwner = (
  pathname: string
): "ADMIN" | "DOCTOR" | "PATENT" | "COMMON" | null => {
  if (isRouteMatch(pathname, adminProtectedRoutes)) {
    return "ADMIN";
  } else if (isRouteMatch(pathname, doctorProtectedRoutes)) {
    return "DOCTOR";
  } else if (isRouteMatch(pathname, PATENTProtectedRoutes)) {
    return "PATENT";
  } else if (isRouteMatch(pathname, commonProtectedRoutes)) {
    return "COMMON";
  } else {
    return null;
  }
};

export const getDefaultDashboardRoute = (role: UserRole): string => {
  if (role === "ADMIN") {
    return "/admin/dashboard";
  }
  if (role === "DOCTOR") {
    return "/doctor/dashboard";
  }
  if (role === "PATENT") {
    return "/dashboard";
  }
  return "/";
};

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const accessToken = request.cookies.get("accessToken")?.value || null;
  let userRole: UserRole | null = null;

  if (accessToken) {
    const verifiedToken = jwt.verify(
      accessToken,
      process.env.JWT_ACCESS_SECRET!
    );
    if (typeof verifiedToken === "string") {
      cookieStore.delete("accessToken");
      cookieStore.delete("refreshToken");
      return NextResponse.redirect(new URL("/login", request.url));
    }
    userRole = verifiedToken.role;
  }
  const routerOwner = getRouteOwner(pathname);
  const isAuth = isAuthRoute(pathname);

  if (accessToken && isAuth)
    return NextResponse.redirect(
      new URL(getDefaultDashboardRoute(userRole as UserRole), request.url)
    );

  if (!accessToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (routerOwner === null) {
    return NextResponse.next();
  }

  if (routerOwner === "COMMON") {
    if (!accessToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }
  if (
    routerOwner === "ADMIN" ||
    routerOwner === "DOCTOR" ||
    routerOwner === "PATENT"
  ) {
    if (userRole !== routerOwner) {
      return NextResponse.redirect(
        new URL(getDefaultDashboardRoute(userRole as UserRole), request.url)
      );
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.well-known).*)",
  ],
};
