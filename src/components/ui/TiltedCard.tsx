import { type ReactNode, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

interface TiltedCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltedCard({ children, className = '', maxTilt = 11 }: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const [active, setActive] = useState(false);

  const smoothX = useSpring(rotateX, { stiffness: 280, damping: 22 });
  const smoothY = useSpring(rotateY, { stiffness: 280, damping: 22 });
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.45), transparent 60%)`;

  const updateFromPoint = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);
    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const reset = () => {
    setActive(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        ref={ref}
        onPointerEnter={(e) => {
          setActive(true);
          updateFromPoint(e.clientX, e.clientY);
        }}
        onPointerDown={(e) => {
          setActive(true);
          updateFromPoint(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse' || e.buttons > 0) {
            setActive(true);
            updateFromPoint(e.clientX, e.clientY);
          }
        }}
        onPointerUp={reset}
        onPointerLeave={reset}
        onPointerCancel={reset}
        whileTap={{ scale: 0.98 }}
        style={{
          rotateX: smoothX,
          rotateY: smoothY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: active ? 0.35 : 0,
            background: glareBg,
          }}
        />
      </motion.div>
    </div>
  );
}
