import type { Metadata } from "next";
import { MenuPageContent } from "@/components/MenuPageContent";

export const metadata: Metadata = {
  title: "Coffee Bayt | Full Menu",
  description:
    "Browse the curated Coffee Bayt menu online and download the full print menu PDF.",
};

export default function MenuPage() {
  return <MenuPageContent />;
}
