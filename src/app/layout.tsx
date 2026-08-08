import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { RoleProvider } from "@/components/RoleProvider";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Meridian — AI Tax Workspace",
  description:
    "Vercel-deployable prototype of an AI-powered tax platform case study (traceability, collaboration, roles, trust).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full antialiased">
        <RoleProvider>{children}</RoleProvider>
      </body>
    </html>
  );
}
