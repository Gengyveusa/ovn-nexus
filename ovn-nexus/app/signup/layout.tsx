import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = {
  ...pageMetadata({ path: "/signup", title: "Create an account — OVN Nexus", description: "Create your OVN Nexus account." }),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
