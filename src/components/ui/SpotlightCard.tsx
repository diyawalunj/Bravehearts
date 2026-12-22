import { type ReactNode, useRef, useState } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.14)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const updatePos = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: clientX - rect.left, y: clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={(e) => {
        updatePos(e.clientX, e.clientY);
        setOpacity(1);
      }}
      onPointerDown={(e) => {
        updatePos(e.clientX, e.clientY);
        setOpacity(1);
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' || e.buttons > 0) {
          updatePos(e.clientX, e.clientY);
        }
      }}
      onPointerUp={() => setOpacity(0)}
      onPointerLeave={() => setOpacity(0)}
      onPointerCancel={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
