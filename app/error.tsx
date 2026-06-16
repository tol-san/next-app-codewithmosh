"use client"
import React from 'react'


interface Props {
    error: Error;
    reset: () => void;
}

export default function Error({error, reset}: Props) {
    console.log("Error", error)
    return (
        <>
            <div>An unexpected error has been occurred.</div>
            <button className="btn" onClick={() => reset()}>Retry</button>
        </>
    )
}
