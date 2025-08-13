// app/layout.tsx
import type { Metadata } from "next";
import "@/globals.css";
import Providers from "./providers"; // klientkomponent (under)

export const metadata: Metadata = {
  title: "Ergo Smart",
  description: "Ergonomiske hygieniske kluter",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
