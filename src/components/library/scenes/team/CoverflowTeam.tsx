"use client";

import { useRef, useState, useEffect, useCallback, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  animate,
  type MotionValue,
  type PanInfo
} from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CoverflowTeamItem = {
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  className?: string;
  caption?: ReactNode;
};

export type CoverflowTeamProps = {
  items?: CoverflowTeamItem[];
  angle?: number;
  className?: string;
  cardClassName?: string;
  imageFrameClassName?: string;
  stageClassName?: string;
  flowProgress?: MotionValue<number>;
  flowStep?: number;
  flowOnReducedMotion?: boolean;
  flowLoop?: boolean;
  showControls?: boolean;
  initialIndex?: number;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const defaultItems: CoverflowTeamItem[] = [34939749, 6215303, 7870270, 34757861, 8123906, 4427506, 37264834].map((id) => ({ imageSrc: photo(id) }));

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 4);

const Card = ({
  item,
  index,
  offset,
  maxDistance,
  angle,
  count,
  progress,
  flow,
  flowStep,
  loop,
  cardClassName,
  imageFrameClassName,
  onClick,
  isActive
}: {
  item: CoverflowTeamItem;
  index: number;
  offset: number;
  maxDistance: number;
  angle: number;
  count: number;
  progress: MotionValue<number>;
  flow?: MotionValue<number>;
  flowStep: number;
  loop: boolean;
  cardClassName?: string;
  imageFrameClassName?: string;
  onClick?: () => void;
  isActive?: boolean;
}) => {
  const reduceVideo = useReducedMotion() ?? false;
  const distance = Math.abs(offset);
  const side = Math.sign(offset);
  const delay = maxDistance ? (distance / maxDistance) * 0.35 : 0;
  const open = useTransform(progress, (p) => ease(clamp((p / 0.5 - delay) / (1 - delay))));
  const driver = flow ?? open;
  const rel = (v: number) => {
    if (!loop) return offset - (clamp(v) - 0.5) * (count - 1);
    const d = (((offset + maxDistance - v) % count) + count) % count;
    return d >= count / 2 ? d - count : d;
  };
  const edge = (v: number) => (loop ? clamp((count / 2 - Math.abs(rel(v))) * 2) : 1);
  const x = useTransform(driver, (v) => (flow ? `${rel(v) * flowStep}%` : `${(offset * 42 + side * 22) * v}%`));
  const y = useTransform(driver, (v) => (flow ? "0%" : `${(1 - v) * 30}%`));
  const z = useTransform(driver, (v) => (flow ? -Math.abs(rel(v)) * 150 : -distance * 150 * v - (1 - v) * 260));
  const rotateY = useTransform(driver, (v) => (flow ? -Math.max(-1, Math.min(1, rel(v))) * angle : -side * angle * v));
  const opacity = useTransform(driver, (v) => (flow ? clamp(2.6 - Math.abs(rel(v))) * edge(v) : clamp(v * 1.6)));
  const imageScale = useTransform(driver, (v) => (flow ? 1 : 1.3 - v * 0.3));
  const zIndex = useTransform(driver, (v) => Math.round((count - (flow ? Math.abs(rel(v)) : distance)) * 2));
  const shade = useTransform(driver, (v) => Math.min((flow ? Math.abs(rel(v)) : distance) * 0.12, 0.45));

  return (
    <motion.div
      onClick={onClick}
      data-index={index}
      aria-current={isActive ? "true" : undefined}
      style={{ x, y, z, rotateY, opacity, zIndex }}
      className={cn(
        "absolute inset-0 flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-card border border-border shadow-2xl will-change-transform cursor-pointer select-none touch-pan-y",
        cardClassName,
        item.className
      )}
    >
      <div className={cn("relative min-h-0 w-full flex-1 overflow-hidden rounded-[inherit]", imageFrameClassName)}>
        {item.videoSrc ? (
          <video src={item.videoSrc} poster={item.imageSrc} autoPlay={!reduceVideo} muted loop playsInline aria-label={item.imageAlt} className="size-full object-cover pointer-events-none" />
        ) : (
          <MotionMedia src={item.imageSrc} alt={item.imageAlt ?? ""} draggable={false} loading="lazy" decoding="async" className="size-full object-cover pointer-events-none" style={{ scale: imageScale }} />
        )}
      </div>
      {item.caption}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
    </motion.div>
  );
};

const CoverflowTeam = ({
  items = defaultItems,
  angle = 42,
  className,
  cardClassName,
  imageFrameClassName,
  stageClassName,
  flowProgress,
  flowStep = 62,
  flowOnReducedMotion = false,
  flowLoop = false,
  showControls = true,
  initialIndex
}: CoverflowTeamProps) => {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  usePreloadImages(ref, "150%");

  const [activeIndex, setActiveIndex] = useState(() => initialIndex ?? Math.floor((items.length - 1) / 2));
  const internalProgress = useMotionValue(items.length > 1 ? activeIndex / (items.length - 1) : 0);
  const smoothInternalFlow = useSpring(internalProgress, { stiffness: 220, damping: 26, mass: 0.4 });

  useEffect(() => {
    if (items.length > 1 && !flowProgress) {
      animate(internalProgress, activeIndex / (items.length - 1), {
        type: "spring",
        stiffness: 220,
        damping: 26,
        mass: 0.4
      });
    }
  }, [activeIndex, items.length, internalProgress, flowProgress]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3, restDelta: 0.0001 });
  const progress = useTransform(smooth, (p) => (reduce ? 1 : p));
  const drift = useTransform(smooth, (p) => (reduce || flowProgress ? 0 : (p - 0.5) * -14));
  const center = (items.length - 1) / 2;
  const flow = reduce && !flowOnReducedMotion ? undefined : (flowProgress ?? smoothInternalFlow);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (flowLoop ? (prev - 1 + items.length) % items.length : Math.max(0, prev - 1)));
  }, [flowLoop, items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (flowLoop ? (prev + 1) % items.length : Math.min(items.length - 1, prev + 1)));
  }, [flowLoop, items.length]);

  const isDragging = useRef(false);
  const dragStartProgress = useRef(0);

  const handlePanStart = () => {
    isDragging.current = true;
    dragStartProgress.current = internalProgress.get();
  };

  const handlePan = (_: unknown, info: PanInfo) => {
    if (items.length <= 1) return;
    const sensitivity = 400;
    const progressDelta = -info.offset.x / sensitivity;
    const newProgress = Math.min(1, Math.max(0, dragStartProgress.current + progressDelta));
    internalProgress.set(newProgress);
  };

  const handlePanEnd = (_: unknown, info: PanInfo) => {
    isDragging.current = false;
    if (items.length <= 1) return;

    const currentVal = internalProgress.get();
    let targetIndex = Math.round(currentVal * (items.length - 1));

    if (info.velocity.x < -200) {
      targetIndex = flowLoop ? (activeIndex + 1) % items.length : Math.min(items.length - 1, activeIndex + 1);
    } else if (info.velocity.x > 200) {
      targetIndex = flowLoop ? (activeIndex - 1 + items.length) % items.length : Math.max(0, activeIndex - 1);
    } else if (Math.abs(info.offset.x) > 30) {
      if (info.offset.x < -30) {
        targetIndex = flowLoop ? (activeIndex + 1) % items.length : Math.min(items.length - 1, activeIndex + 1);
      } else if (info.offset.x > 30) {
        targetIndex = flowLoop ? (activeIndex - 1 + items.length) % items.length : Math.max(0, activeIndex - 1);
      }
    }

    if (!flowLoop) {
      targetIndex = Math.min(items.length - 1, Math.max(0, targetIndex));
    }
    setActiveIndex(targetIndex);
  };

  return (
    <div ref={ref} className={cn("relative flex flex-col items-center justify-center w-full overflow-hidden", className)}>
      <div className="relative flex h-[clamp(360px,46vw,560px)] w-full items-center justify-center [perspective:1400px]">
        <motion.div
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          className={cn("relative aspect-[3/4] h-[90%] w-[clamp(16rem,28vw,22rem)] touch-pan-y select-none cursor-grab active:cursor-grabbing", stageClassName)}
          style={{ transformStyle: "preserve-3d", rotateY: drift }}
        >
          {items.map((item, i) => (
            <Card
              key={i}
              index={i}
              item={item}
              offset={i - center}
              maxDistance={center}
              angle={angle}
              count={items.length}
              progress={progress}
              flow={flow}
              flowStep={flowStep}
              loop={flowLoop && items.length > 2}
              cardClassName={cardClassName}
              imageFrameClassName={imageFrameClassName}
              isActive={i === activeIndex}
              onClick={() => {
                if (Math.abs(internalProgress.get() - i / (items.length - 1)) > 0.05) {
                  setActiveIndex(i);
                }
              }}
            />
          ))}
        </motion.div>
      </div>

      {showControls && items.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-4 z-20 relative select-none">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!flowLoop && activeIndex === 0}
            aria-label="Previous card"
            className="inline-flex items-center justify-center size-10 rounded-full border border-border bg-card text-foreground shadow-md transition-all hover:bg-secondary hover:text-secondary-foreground disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="flex items-center justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  i === activeIndex
                    ? "w-8 bg-accent shadow-sm"
                    : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!flowLoop && activeIndex === items.length - 1}
            aria-label="Next card"
            className="inline-flex items-center justify-center size-10 rounded-full border border-border bg-card text-foreground shadow-md transition-all hover:bg-secondary hover:text-secondary-foreground disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default CoverflowTeam;
