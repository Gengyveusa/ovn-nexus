import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = {
  ...pageMetadata({ path: "/login", title: "Sign in — OVN Nexus", description: "Sign in to your OVN Nexus account." }),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
