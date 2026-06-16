import React, {ReactNode} from 'react'

export default function AdminLayout({children}: {children: ReactNode}) {
    return (
        <div className="flex">
            <aside className="bg-slate-200 p-5 mr-5">Admin Sidebar</aside>
            <div>{children}</div>
        </div>
    )
}
