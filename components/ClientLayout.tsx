"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import { KafiBotOverlay } from "@/components/KafiBotOverlay";
import dynamic from "next/dynamic";

const HackerClickEffect = dynamic(
  () => import("@/components/HackerClickEffect"),
  { ssr: false }
);

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <>
      <HackerClickEffect />
      {children}
      <Footer onOpenChat={() => setIsChatOpen(true)} />
      <KafiBotOverlay
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </>
  );
}