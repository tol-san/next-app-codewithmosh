import React, {Suspense} from 'react'
import UserTable from "@/app/users/UserTable";
import Link from "next/link";


export default async function UserPage({searchParams}: { searchParams: Promise<{ sortOrder: string }> }) {
    const {sortOrder} = await searchParams
    return (
        <>
            <div className="font-bold text-xl">User Page</div>
            <Link href="/users/new" className="btn my-1">New User</Link>
            <Suspense fallback={<p>Loading...</p>}>
                <UserTable sortOrder={sortOrder}/>
            </Suspense>
        </>
    )
}
