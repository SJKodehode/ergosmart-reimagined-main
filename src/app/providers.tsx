"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import HeroUIProvider from "@/components/HeroUIProvider";       // <-- legg denne inn
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <HeroUIProvider>
          <HeroUIProvider>
            <Toaster />
            <Sonner />
            {children}
          </HeroUIProvider>
        </HeroUIProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
