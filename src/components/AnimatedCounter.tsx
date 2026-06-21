import { useEffect, useState, useRef } from 'react';
import { useInView, animate } from 'motion/react';

const COUT_SOLUTIONS_FOUNDING_YEAR = 2015;
const LEGACY_EXPERTISE_COUNTER_VALUE = 10;

interface AnimatedCounterProps {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export default function AnimatedCounter({ from, to, duration = 2, suffix = '', prefix = '' }: AnimatedCounterProps) {
  const resolvedTo = to === LEGACY_EXPERTISE_COUNTER_VALUE && prefix === '+' && suffix === ''
    ? Math.max(0, new Date().getFullYear() - COUT_SOLUTIONS_FOUNDING_YEAR)
    : to;
  const [count, setCount] = useState(from);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, resolvedTo, {
        duration,
        onUpdate(value) {
          setCount(Math.floor(value));
        },
        ease: "easeOut",
      });

      return () => controls.stop();
    }
  }, [from, resolvedTo, duration, isInView]);

  return (
    <span ref={nodeRef} className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
}
