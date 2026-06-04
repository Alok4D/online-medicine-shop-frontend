// middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
    id?: string;
    email?: string;
    role?: "ADMIN" | "SUPERADMIN" | "SUPER_ADMIN" | "USER";
    exp?: number;
}

const authRoutes = ["/login", "/sign-up"];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const accessToken = request.cookies.get("accessToken")?.value;

    // 1. Handle Auth Routes (prevent logged in users from visiting login/sign-up)
    if (authRoutes.includes(pathname)) {
        if (accessToken) {
            try {
                const decoded = jwtDecode<JwtPayload>(accessToken);
                // Check if token is still valid
                const isNotExpired = decoded.exp
                    ? decoded.exp * 1000 > Date.now()
                    : true;

                if (isNotExpired) {
                    if (
                        decoded.role === "ADMIN" ||
                        decoded.role === "SUPERADMIN" ||
                        decoded.role === "SUPER_ADMIN"
                    ) {
                        return NextResponse.redirect(
                            new URL("/dashboard", request.url),
                        );
                    }
                    return NextResponse.redirect(new URL("/", request.url));
                }
            } catch (error) {
                // If decoding fails, treat as not logged in and allow login page
            }
        }
        return NextResponse.next();
    }

    // 2. Protect Admin Dashboard Routes
    if (pathname.startsWith("/dashboard")) {
        if (!accessToken) {
            const loginUrl = new URL("/login", request.url);
            loginUrl.searchParams.set("redirect", pathname);
            return NextResponse.redirect(loginUrl);
        }

        try {
            const decoded = jwtDecode<JwtPayload>(accessToken);

            // Expiration check
            if (decoded.exp && decoded.exp * 1000 < Date.now()) {
                const response = NextResponse.redirect(
                    new URL("/login", request.url),
                );
                response.cookies.delete("accessToken");
                return response;
            }

            // Role authorization
            if (
                decoded.role !== "ADMIN" &&
                decoded.role !== "SUPERADMIN" &&
                decoded.role !== "SUPER_ADMIN"
            ) {
                // Redirect non-admins to home page
                return NextResponse.redirect(new URL("/", request.url));
            }
        } catch (error) {
            // Malformed token
            const response = NextResponse.redirect(
                new URL("/login", request.url),
            );
            response.cookies.delete("accessToken");
            return response;
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/dashboard", "/login", "/sign-up"],
};
