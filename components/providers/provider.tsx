"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "../header";
import { ProviderAuthContent } from "./providerAuthContent";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function Provider({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider>
      <ConvexProvider client={convex}>
        <Header/>
        <ProviderAuthContent>
          {children}
        </ProviderAuthContent>
        <Toaster richColors />
      </ConvexProvider>
    </ClerkProvider>
  );
}
