import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;

            const protectedRoutes = [
                "/users",
                // "/dashboard",
            ];

            const isProtectedRoute = protectedRoutes.some((route) =>
                nextUrl.pathname.startsWith(route)
            );

            if (isProtectedRoute) {
                return isLoggedIn;
            }

            return true;
        },
    },

    providers: [],
} satisfies NextAuthConfig;