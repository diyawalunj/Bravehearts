import { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring } from 'motion/react';

interface CountUpProps {
  to: number;
  from?: number;
  suffix?: string;
  className?: string;
  separator?: boolean;
}

export function CountUp({
  to,
  from = 0,
  suffix = '',
  className = '',
  separator = false,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const motionVal = useMotionValue(from);
  const spring = useSpring(motionVal, { stiffness: 75, damping: 20, mass: 0.8 });
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (inView) {
      motionVal.set(to);
    }
  }, [inView, motionVal, to]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [spring]);

  const formatted = separator ? display.toLocaleString('en-IN') : String(display);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
}
