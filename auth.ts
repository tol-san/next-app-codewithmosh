import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import {authConfig} from "./auth.config"
import {PrismaAdapter} from "@auth/prisma-adapter";
import {prisma} from "@/lib/prisma";
import Credentials from "next-auth/providers/credentials";
import bcrypt from 'bcrypt'

export const {handlers, auth, signIn, signOut} = NextAuth({
    ...authConfig,
    adapter: PrismaAdapter(prisma),
    session: {strategy: "jwt"},
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email", placeholder: "Email" },
                password: { label: "Password", type: "password", placeholder: "Password"},
            },
            async authorize(credentials, request) {
                if (!credentials?.email || !credentials?.password)
                    return null;
                const user = await prisma.user.findUnique({
                    where: {email: credentials.email as string}
                })

                if (!user) return null;

                const passwordMatch = await bcrypt.compare(credentials.password as string, user.hashedPassword!);
                return passwordMatch ? user : null;
            }
        }),
        Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
        })],
})