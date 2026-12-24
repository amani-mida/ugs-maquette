import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { M2Footer } from "@/components/m2/footer";
import { M2Header } from "@/components/m2/header";

const hanken = Hanken_Grotesk({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-hanken" });

export const metadata: Metadata = { robots: { index: false } };

export default function M2Layout({ children }: { children: ReactNode }) {
  return (
    <div className={`${hanken.variable} m2 on-dark bg-ink`}>
      <M2Header />
      {children}
      <M2Footer />
    </div>
  );
}
