"use client";

import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ExternalLink } from "lucide-react";
import { Menu } from "@/components/Menu";
import { useSiteContent } from "@/lib/use-site-content";

export function MenuPageContent() {
  const content = useSiteContent();

  return (
    <main className="bg-cream pb-20">
      <section className="bg-warm-white py-14 sm:py-20">
        <div className="section-shell">
          <Link className="menu-back-link" href={content.menuPage.backLink.href}>
            <ArrowLeft className="h-4 w-4" />
            {content.menuPage.backLink.label}
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:mt-8 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="section-kicker">{content.menuPage.eyebrow}</p>
              <h1 className="section-title mt-4">{content.menuPage.heading}</h1>
              <p className="section-copy mt-4">{content.menuPage.summary}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
              <a
                className="button-primary menu-action-button text-center"
                href={content.menuPage.orderLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                {content.menuPage.orderLinkLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                className="button-secondary menu-action-button text-center"
                href={content.menuPage.downloadLink}
                download
              >
                <ArrowDownToLine className="h-4 w-4" />
                {content.menuPage.pdfLinkLabel}
              </a>
              <a
                className="button-secondary menu-action-button text-center"
                href={content.menuPage.pdfEmbedLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                {content.menuPage.openPdfLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Menu
        categories={content.menuCategories}
        heading={content.menuPage.previewHeading}
        kicker={content.menuSection.kicker}
        nextCategoryLabel={content.menuSection.nextCategoryLabel}
        orderOnlineHref={content.menuPage.orderLink}
        orderOnlineLabel={content.menuPage.orderLinkLabel}
        previousCategoryLabel={content.menuSection.previousCategoryLabel}
        showFullMenuLink={false}
        summary={content.menuPage.previewSummary}
      />

      <section className="pb-8 sm:pb-10">
        <div className="section-shell">
          <div className="surface-card p-3 sm:p-4">
            <iframe
              className="menu-pdf-frame"
              src={content.menuPage.pdfEmbedLink}
              title={content.menuPage.pdfFrameTitle}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
