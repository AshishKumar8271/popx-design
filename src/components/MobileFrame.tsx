import React from 'react'

interface MobileFrameProps {
    children: React.ReactNode
    className?: string
}

export default function MobileFrame({ children, className = '' }: MobileFrameProps) {
    return (
        <div className="h-screen w-full flex items-center justify-center p-4">
            <div className={`h-full w-sm max-w-full border rounded-md bg-slate-50 shadow-sm flex flex-col p-6 ${className}`}>
                {children}
            </div>
        </div>
    )
}
