"use client";
import React from 'react'
import {useRouter} from "next/navigation";

export default function NewUserPage() {
    const router = useRouter();
    return (
        <div>
            <button onClick={() => router.push("/users")} className="btn btn-primary">CREATE</button>
        </div>

    )
}
