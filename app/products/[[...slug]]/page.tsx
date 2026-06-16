import React from 'react'

interface Props {
    params: Promise<{ slug: string[] }>;
    searchParams: Promise<{sortOrder: string}>;
}

export default async function Page({params, searchParams}: Props) {
    const {slug}= await params;
    const {sortOrder} = await searchParams;
    return (
        <div>Products page: {slug} {sortOrder} </div>
    )
}
