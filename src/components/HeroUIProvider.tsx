"use client";

import type { ReactNode } from "react";
import { HeroUIProvider as Provider } from "@heroui/react";
import { useRouter } from "next/navigation";

export default function HeroUIProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <Provider
      // HeroUI forventer en navigate-funksjon. I Next bruker vi router.push.
      navigate={(to: string) => router.push(to)}
    >
      {children}
    </Provider>
  );
}
