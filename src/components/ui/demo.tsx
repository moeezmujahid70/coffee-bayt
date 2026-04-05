"use client";

import { motion } from "motion/react";
import { ReviewItem } from "@/lib/constants";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";

type TestimonialsProps = {
  items: ReviewItem[];
};

export function Testimonials({ items }: TestimonialsProps) {
  const firstColumn = items.slice(0, 2);
  const secondColumn = items.slice(2, 4);
  const thirdColumn = items.slice(4, 6);

  const mappedColumns = [firstColumn, secondColumn, thirdColumn].filter(
    (column) => column.length > 0,
  );

  return (
    <section className="testimonial-section relative">
      <div className="section-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="testimonials-mask mt-20 overflow-hidden sm:mt-24"
        >
          <div className="flex justify-center gap-6">
            {mappedColumns[0] ? (
              <TestimonialsColumn testimonials={mappedColumns[0]} duration={15} />
            ) : null}
            {mappedColumns[1] ? (
              <TestimonialsColumn
                testimonials={mappedColumns[1]}
                className="hidden md:block"
                duration={19}
              />
            ) : null}
            {mappedColumns[2] ? (
              <TestimonialsColumn
                testimonials={mappedColumns[2]}
                className="hidden lg:block"
                duration={17}
              />
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
