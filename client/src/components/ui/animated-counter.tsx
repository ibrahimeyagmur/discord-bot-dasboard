"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  duration = 2000,
  className,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    // Parse the target value
    const cleanValue = value.replace(/[^0-9.]/g, "");
    const targetNumber = parseFloat(cleanValue);
    const suffix = value.replace(/[0-9.,]/g, "");
    const hasDecimal = cleanValue.includes(".");
    const decimalPlaces = hasDecimal
      ? cleanValue.split(".")[1]?.length || 0
      : 0;

    if (isNaN(targetNumber)) {
      setDisplayValue(value);
      return;
    }

    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = startValue + (targetNumber - startValue) * easeOut;

      if (hasDecimal) {
        setDisplayValue(currentValue.toFixed(decimalPlaces) + suffix);
      } else {
        const formatted = Math.floor(currentValue).toLocaleString("tr-TR");
        setDisplayValue(formatted + suffix);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Ensure final value is exact
        if (hasDecimal) {
          setDisplayValue(targetNumber.toFixed(decimalPlaces) + suffix);
        } else {
          setDisplayValue(targetNumber.toLocaleString("tr-TR") + suffix);
        }
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}
