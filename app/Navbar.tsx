import React from 'react'
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-slate-200 p-5">
            <Link className="mr-5" href="/">Next.js</Link>
            <Link href="/users">Users</Link>
        </nav>
    )
}
