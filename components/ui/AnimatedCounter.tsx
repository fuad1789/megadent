"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
  light?: boolean;
}

export default function AnimatedCounter({
  target,
  suffix = "",
  label,
  light = false,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), target);
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div
        className={`text-5xl md:text-6xl font-bold mb-2 ${
          light ? "text-gold" : "text-gold"
        }`}
      >
        {count.toLocaleString()}
        <span className="text-3xl">{suffix}</span>
      </div>
      <div
        className={`text-sm font-medium tracking-wide uppercase ${
          light ? "text-white/70" : "text-navy/60"
        }`}
      >
        {label}
      </div>
    </div>
  );
}
