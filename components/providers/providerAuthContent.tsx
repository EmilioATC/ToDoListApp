'use client'

import { UsuarioInfo } from "@/components/usuario-info";
import { useAuth } from "@clerk/nextjs";
import { ReactNode } from "react";

export function ProviderAuthContent({ children }: { children: ReactNode }) {
    const { isSignedIn } = useAuth();
    if (isSignedIn) {
        return (
            <div className="w-full flex flex-col">
                <UsuarioInfo/>
                {children}
            </div>
        );
    } else {
        return ( 
        <div className="w-full flex flex-col">
            {children}
        </div>)
    }
}