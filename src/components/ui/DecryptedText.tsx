import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#%&*';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  animateOnMount?: boolean;
}

export function DecryptedText({
  text,
  className = '',
  speed = 28,
  animateOnMount = false,
}: DecryptedTextProps) {
  const [display, setDisplay] = useState(text);
  const [trigger, setTrigger] = useState(animateOnMount ? 1 : 0);

  useEffect(() => {
    if (trigger === 0) return;

    let frame = 0;
    const interval = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '@' || char === '_' || char === '.') return char;
          if (idx < frame / 2) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setDisplay(next);
      frame += 1;

      if (frame / 2 >= text.length) {
        setDisplay(text);
        window.clearInterval(interval);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [trigger, text, speed]);

  return (
    <span
      className={className}
      onPointerEnter={() => setTrigger((prev) => prev + 1)}
      onPointerDown={() => setTrigger((prev) => prev + 1)}
      onFocus={() => setTrigger((prev) => prev + 1)}
    >
      {display}
    </span>
  );
}
