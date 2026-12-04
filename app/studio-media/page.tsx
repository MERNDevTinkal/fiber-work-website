import type { Metadata } from "next";
import { StudioMediaManager } from "@/components/studio-media-manager";

export const metadata: Metadata = {
  title: "Studio Media Manager | Abhi Creation",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function StudioMediaPage() {
  return <StudioMediaManager />;
}
