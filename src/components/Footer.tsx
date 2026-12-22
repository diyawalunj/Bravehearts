import { ArrowUp, Instagram, Mail } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { PixelHeart } from './PixelHeart';
import { Magnet } from './ui/Magnet';

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.47-.29z" />
    </svg>
  );
}

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#f2f2ef] pixel-grid-light text-black px-6 pt-20 pb-10 border-t border-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center gap-8 pb-12 border-b border-black/15">
          <div className="flex flex-col items-center gap-3">
            <PixelHeart variant="dark" className="w-8 h-7" />
            <p className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.84]">
              {CLUB_INFO.name}
            </p>
          </div>

          <div className="flex flex-col items-center gap-3.5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-black/60">
              Contact Us
            </p>
            <div className="flex items-center justify-center gap-3.5">
              <Magnet strength={0.28}>
                <a
                  href={CLUB_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-black/25 bg-[#f2f2ef]/80 text-black hover:bg-black hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" strokeWidth={1.75} />
                </a>
              </Magnet>

              <Magnet strength={0.28}>
                <a
                  href={CLUB_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-black/25 bg-[#f2f2ef]/80 text-black hover:bg-black hover:text-white transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </Magnet>

              <Magnet strength={0.28}>
                <a
                  href={CLUB_INFO.emailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email brc.inquiries@gmail.com"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-black/25 bg-[#f2f2ef]/80 text-black hover:bg-black hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5" strokeWidth={1.75} />
                </a>
              </Magnet>
            </div>
          </div>

          <Magnet strength={0.28}>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-black text-white hover:bg-black/85 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </Magnet>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-black/60 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {CLUB_INFO.shortName}</p>
          <p>{CLUB_INFO.handle} · {CLUB_INFO.cityShort}</p>
        </div>
      </div>
    </footer>
  );
}
