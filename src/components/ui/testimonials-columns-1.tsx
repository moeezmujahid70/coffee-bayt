"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ReviewItem } from "@/lib/constants";

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: ReviewItem[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent"
      >
        {[...new Array(2).fill(0)].map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ quote, image, author, role }, i) => (
              <div className="testimonial-card max-w-xs w-full" key={`${author}-${index}-${i}`}>
                <div className="testimonial-quote">{quote}</div>
                <div className="mt-5 flex items-center gap-3">
                  <Image
                    width={40}
                    height={40}
                    src={image}
                    alt={author}
                    className="h-10 w-10 rounded-full object-cover"
                    sizes="40px"
                  />
                  <div className="flex flex-col">
                    <div className="font-medium leading-5 tracking-tight text-brown">{author}</div>
                    <div className="testimonial-role">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
