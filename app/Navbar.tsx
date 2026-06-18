"use client"
import React from 'react'
import Link from "next/link";
import {useSession, signOut} from "next-auth/react";

export default function Navbar() {

    const {status, data: session} = useSession();
    return (
        <nav className="flex bg-slate-200 p-5">
            <Link className="mr-5" href="/">Next.js</Link>
            <Link className="mr-5" href="/users">Users</Link>
            {status === "authenticated" && <div>
                {session.user!.name}
                <button className="ml-5 cursor-pointer" onClick={() => signOut({redirectTo: "/"})}>Sign Out</button>
            </div>}
            {status === "unauthenticated" &&<Link className="mr-5" href="/api/auth/signin">Login</Link>}
        </nav>
    )
}
