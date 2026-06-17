export { auth as proxy } from "@/auth"

export const config = {
    matcher: [
        "/users/:path*",
        '/((?!api|_next/static|_next/image|.*\\.png$).*)',
    ],
}