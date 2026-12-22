import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { PixelHeart } from '../PixelHeart';

interface VelocityScrollBandProps {
  items: string[];
  baseVelocity?: number;
}

export function VelocityScrollBand({
  items,
  baseVelocity = -1.8,
}: VelocityScrollBandProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.5], {
    clamp: false,
  });

  const directionRef = useRef(1);
  const x = useTransform(baseX, (v) => {
    const wrapped = ((((v + 50) % 50) + 50) % 50) - 50;
    return `${wrapped}%`;
  });

  useAnimationFrame((_, delta) => {
    let moveBy = directionRef.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 3.5);
    baseX.set(baseX.get() + moveBy);
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-full overflow-x-clip overflow-y-hidden py-4 select-none bg-[#0a0a0a] border-y border-white/10"
    >
      {/* Smooth edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 z-10 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 z-10 bg-gradient-to-l from-[#0a0a0a] to-transparent" />

      <motion.div style={{ x }} className="flex w-max items-center whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-8 px-8 font-mono text-xs sm:text-[13px] font-medium tracking-[0.22em] uppercase text-white/75"
          >
            <span>{item}</span>
            <PixelHeart variant="light" className="w-3 h-2.5 opacity-60 shrink-0" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
