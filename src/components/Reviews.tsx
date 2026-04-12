import { ArrowUpRight, Star } from "lucide-react";
import { Testimonials } from "@/components/ui/demo";
import { ReviewsContent } from "@/lib/constants";

type ReviewsProps = {
  content: ReviewsContent;
};

export function Reviews({ content }: ReviewsProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="section-intro-left">
            <p className="section-kicker">{content.eyebrow}</p>
            <div className="mt-4 flex items-start gap-2.5 sm:gap-3">
              <Star className="reviews-star h-8 w-8 fill-current sm:h-10 sm:w-10" />
              <h2 className="reviews-title">{content.heading}</h2>
            </div>
            <p className="section-copy mt-4">{content.summary}</p>
          </div>
          <a
            className="button-secondary w-full self-start sm:w-auto"
            href={content.buttonLink}
            rel="noopener noreferrer"
            target="_blank"
          >
            {content.buttonLabel}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
      <Testimonials
        items={content.items}
      />
    </section>
  );
}
