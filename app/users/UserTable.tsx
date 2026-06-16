import React from 'react'
import Link from "next/link";
import {sort} from "fast-sort";

interface User {
    id: number;
    name: string;
    email: string;
}

export default async function UserTable({sortOrder}: { sortOrder: string }) {
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {cache: "no-store"})
    const users: User[] = await res.json();

    const sortedUser = sort(users).asc(
        sortOrder === "email"
            ? user => user.email
            : user => user.name);

    return (
        <table className="table">
            <thead>
            <tr>
                <th>
                    <Link href="/users?sortOrder=name">Name</Link>
                </th>
                <th>
                    <Link href="/users?sortOrder=email">Email</Link>
                </th>
            </tr>
            </thead>
            <tbody>
            {sortedUser.map(u => <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
            </tr>)}
            </tbody>
        </table>
    )
}
