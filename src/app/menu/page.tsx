import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ExternalLink } from "lucide-react";
import { Menu } from "@/components/Menu";
import { MENU_CATEGORIES, MENU_PAGE_CONTENT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Coffee Bayt | Full Menu",
  description:
    "Browse the curated Coffee Bayt menu online and download the full print menu PDF.",
};

export default function MenuPage() {
  return (
    <main className="bg-cream pb-20">
      <section className="bg-warm-white py-16 sm:py-20">
        <div className="section-shell">
          <Link className="menu-back-link" href={MENU_PAGE_CONTENT.backLink.href}>
            <ArrowLeft className="h-4 w-4" />
            {MENU_PAGE_CONTENT.backLink.label}
          </Link>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="section-kicker">{MENU_PAGE_CONTENT.eyebrow}</p>
              <h1 className="section-title mt-4">{MENU_PAGE_CONTENT.heading}</h1>
              <p className="section-copy mt-4">{MENU_PAGE_CONTENT.summary}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
              <a
                className="button-primary menu-action-button text-center"
                href={MENU_PAGE_CONTENT.orderLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                Order online via Wolt
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                className="button-secondary menu-action-button text-center"
                href={MENU_PAGE_CONTENT.downloadLink}
                download
              >
                <ArrowDownToLine className="h-4 w-4" />
                {MENU_PAGE_CONTENT.pdfLinkLabel}
              </a>
              <a
                className="button-secondary menu-action-button text-center"
                href={MENU_PAGE_CONTENT.pdfEmbedLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                Open PDF in new tab
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Menu
        categories={MENU_CATEGORIES}
        heading={MENU_PAGE_CONTENT.previewHeading}
        orderOnlineHref={MENU_PAGE_CONTENT.orderLink}
        orderOnlineLabel={MENU_PAGE_CONTENT.orderLinkLabel}
        summary="A quick scan of signature categories before the full print menu below."
        showFullMenuLink={false}
      />

      <section className="pb-10">
        <div className="section-shell">
          <div className="surface-card p-3 sm:p-4">
            <iframe
              className="menu-pdf-frame"
              src={MENU_PAGE_CONTENT.pdfEmbedLink}
              title="Coffee Bayt full menu PDF"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
