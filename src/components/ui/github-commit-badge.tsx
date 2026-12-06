"use client";

import { useEffect, useRef, useState } from "react";
import { GitCommitHorizontal, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/components/providers/language-provider";
import type { LatestCommitData } from "@/lib/github";

export function GithubCommitBadge({ data }: { data: LatestCommitData | null }) {
  const { locale } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [textWidth, setTextWidth] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      if (containerRef.current && textRef.current) {
        const singleWidth = textRef.current.offsetWidth;
        setTextWidth(singleWidth);
        setIsOverflowing(singleWidth > containerRef.current.clientWidth);
      }
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [data?.message]);

  if (!data) return null;

  // Скорость ~35 пикселей в секунду, чтобы текст комфортно читался
  const duration = Math.max(6, (textWidth + 24) / 35);

  return (
    <a
      href={data.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={
        locale === "ru"
          ? `Последний коммит на GitHub: ${data.message}`
          : `Latest GitHub commit: ${data.message}`
      }
      className="group inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)]/40 px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--foreground)]/30 hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
      <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--foreground)]">
        {data.repo}:
      </span>

      <div
        ref={containerRef}
        title={data.message}
        className={`relative flex-1 overflow-hidden whitespace-nowrap ${
          isOverflowing
            ? "[mask-image:linear-gradient(to_right,transparent,black_8px,black_calc(100%-12px),transparent)]"
            : ""
        }`}
      >
        {isOverflowing ? (
          <motion.div
            className="flex w-max font-mono text-[11px]"
            animate={isHovered ? undefined : { x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration,
            }}
          >
            <span ref={textRef} className="pr-6">
              {data.message}
            </span>
            <span aria-hidden="true" className="pr-6">
              {data.message}
            </span>
          </motion.div>
        ) : (
          <span ref={textRef} className="inline-block font-mono text-[11px]">
            {data.message}
          </span>
        )}
      </div>

      <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
    </a>
  );
}
