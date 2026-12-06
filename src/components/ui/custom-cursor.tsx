"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Плавная пружинная физика для внешнего кольца
  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Включаем только на устройствах с точной указкой (мышь / трекпад)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    setIsPointerDevice(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsPointerDevice(e.matches);
    };
    mediaQuery.addEventListener("change", handleMediaChange);

    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, input, textarea, [role="button"], [data-magnetic]',
      ) as HTMLElement | null;

      if (interactiveEl) {
        setIsHovering(true);
        const rect = interactiveEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Легкий магнитный сдвиг (20% от расстояния до центра элемента)
        const pullX = e.clientX + (centerX - e.clientX) * 0.2;
        const pullY = e.clientY + (centerY - e.clientY) * 0.2;

        mouseX.set(pullX);
        mouseY.set(pullY);
      } else {
        setIsHovering(false);
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isPointerDevice) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: isVisible ? (isHovering ? 1 : 0.35) : 0,
        width: isHovering ? 38 : 8,
        height: isHovering ? 38 : 8,
        backgroundColor: isHovering
          ? "rgba(255, 255, 255, 0.12)"
          : "rgba(255, 255, 255, 0.7)",
        borderWidth: isHovering ? 1 : 0,
      }}
      transition={{
        width: { type: "spring", stiffness: 320, damping: 25 },
        height: { type: "spring", stiffness: 320, damping: 25 },
        opacity: { duration: 0.2 },
      }}
      className="pointer-events-none fixed top-0 left-0 z-[100] rounded-full border-white/40 mix-blend-difference"
    />
  );
}
