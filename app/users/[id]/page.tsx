import React from 'react'
import {notFound} from "next/navigation";


export default async function UserDetailPage({ params }: { params: Promise<{ id: number }> }) {
    const {id} = await params;
    if (id > 10) notFound();
    return (
        <div>UserDetailPage {id}</div>
    )
}
