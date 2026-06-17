"use client"
import React, {useState} from 'react'
import {CldUploadWidget, CldImage} from "next-cloudinary";

export default function UploadImagePage() {
    const [publicId, setPublicId] = useState("")
    return (
        <>

            <CldUploadWidget
                uploadPreset="ju7zpp2v"
                // get result that upload success here
                onSuccess={(result) => {
                    if (
                        result.info &&
                        typeof result.info === "object" &&
                        "public_id" in result.info
                    ) {
                        setPublicId(result.info.public_id as string);
                    }
                }}
            >
                {({open}) => {
                    return (
                        <button
                            className="btn btn-primary"
                            onClick={() => open()}>UPLOAD</button>
                    )
                }}
            </CldUploadWidget>
            {publicId && <CldImage alt='A cool image' width={270} height={180}  src={publicId}/>}
        </>
    )
}
