import React from 'react'


export default async function PhotoPage({ params }: { params: Promise<{id: number, photoId: number}> }) {

    const { id, photoId } = await params;
    return (
        <div>PhotoPage {id} {photoId}</div>
    )
}
