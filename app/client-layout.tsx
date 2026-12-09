// app/client-layout.tsx
"use client";

import { SessionProvider } from "next-auth/react";
import { Header } from "./_components/header";
import { Footer } from "./_components/footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <main className="min-h-screen">
        <Header />
        {children}
        <Footer />
      </main>
    </SessionProvider>
  );
}
