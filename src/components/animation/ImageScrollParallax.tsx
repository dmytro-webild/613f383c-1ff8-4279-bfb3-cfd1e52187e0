"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ImageScrollParallaxProps = {
  imageSrc?: string;
  imageAlt?: string;
  strength?: number;
  className?: string;
};

const ImageScrollParallax = ({
  imageSrc = "https://img.b2bpic.net/free-photo/young-fitness-girl-black-sportswear-with-headband-backpack-showing-air-tickets-happy-excited-standing-green-wall_141793-55650.jpg",
  imageAlt = "Young fitness girl in black sportswear with headband and backpack showing air tickets happy and excited standing over gr",
  strength = 0.15,
  className = "",
}: ImageScrollParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const travel = Math.max(0, strength);
  const shift = (travel / (1 + 2 * travel)) * 100;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${shift}%`, `${shift}%`]);

  return (
    <div ref={ref} className={cn("relative aspect-[4/3] w-full overflow-hidden rounded-theme", className)}>
      <MotionMedia
        src={imageSrc}
        alt={imageAlt}
        aria-hidden={imageAlt === ""}
        loading="lazy"
        decoding="async"
        style={{ y: reduce ? 0 : y, top: `${-travel * 100}%`, height: `${(1 + 2 * travel) * 100}%` }}
        className="absolute inset-x-0 w-full object-cover will-change-transform"
      />
    </div>
  );
};

export default ImageScrollParallax;
