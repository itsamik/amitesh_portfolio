import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Menu, Moon, RotateCcw, Sun, X } from 'lucide-react';

export const NAV_SECTIONS = [
  { id: 'hero', num: '00', label: 'Intro' },
  { id: 'work', num: '01', label: 'Work' },
  { id: 'experience', num: '02', label: 'Experience' },
  { id: 'skills', num: '03', label: 'Capabilities' },
  { id: 'about', num: '04', label: 'About' },
  { id: 'contact', num: '05', label: 'Contact' },
] as const;

interface NavigationChromeProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onReplayIntro: () => void;
}

export function NavigationChrome({
  activeSection,
  theme,
  onToggleTheme,
  onReplayIntro,
}: NavigationChromeProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredTick, setHoveredTick] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const headTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Left-edge continuous vertical Seam Cable */}
      <div className="seam-cable-track hidden md:block" aria-hidden="true">
        <motion.div
          className="seam-cable-fill"
          style={{ height: '100%', scaleY: smoothProgress }}
        />
        <motion.div
          className="seam-cable-head"
          style={{ top: headTop }}
        />
      </div>

      {/* Fixed Top Navigation Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-all duration-300 md:px-10 md:py-5 ${
          scrolled
            ? 'border-b border-line/60 bg-canvas/75 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        {/* Left: Monogram + Status */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            aria-label="Back to top — Amitesh Kumar"
            data-cursor="interactive"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-panel/70 font-mono text-[0.72rem] font-medium tracking-wider text-fg transition-colors hover:border-accent hover:text-accent"
          >
            AK
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            data-cursor="interactive"
            className="hidden items-center gap-2.5 text-left sm:flex"
          >
            <span className="status-dot h-2 w-2 rounded-full bg-accent" />
            <span className="mono-label text-[0.62rem] text-subtle transition-colors hover:text-fg">
              OPEN TO OPPORTUNITIES
            </span>
          </button>
        </div>

        {/* Center subtle desktop links when scrolled */}
        <nav
          aria-label="Primary sections"
          className={`hidden items-center gap-6 transition-opacity duration-300 lg:flex ${
            scrolled ? 'opacity-100' : 'opacity-75'
          }`}
        >
          {NAV_SECTIONS.slice(1).map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                data-cursor="interactive"
                className={`mono-label relative py-1 text-[0.6rem] transition-colors ${
                  isActive ? 'text-accent' : 'text-faint hover:text-fg'
                }`}
              >
                <span className="mr-1.5 opacity-60">{item.num}</span>
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveBar"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Replay Intro + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay intro animation"
            aria-label="Replay intro animation"
            data-cursor="interactive"
            className="hidden items-center gap-1.5 rounded-full border border-line-strong bg-panel/70 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-subtle transition-colors hover:border-accent hover:text-fg sm:flex"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Intro</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            data-cursor="interactive"
            className="relative flex h-8 w-[60px] items-center rounded-full border border-line-strong bg-panel/80 p-1 transition-colors hover:border-accent"
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`flex h-6 w-6 items-center justify-center rounded-full bg-fg text-canvas ${
                theme === 'light' ? 'ml-auto' : 'mr-auto'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            data-cursor="interactive"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-panel/80 text-fg transition-colors hover:border-accent lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Right-Edge Minimalist Section Tick Rail (Desktop) */}
      <nav
        aria-label="Section index"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex lg:right-6"
      >
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          const isHovered = hoveredTick === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              onMouseEnter={() => setHoveredTick(sec.id)}
              onMouseLeave={() => setHoveredTick(null)}
              data-cursor="interactive"
              aria-label={`Jump to ${sec.num} ${sec.label}`}
              className="group flex items-center gap-3 py-1"
            >
              <span
                className={`mono-label text-[0.58rem] transition-all duration-200 ${
                  isHovered || isActive
                    ? 'translate-x-0 opacity-100'
                    : 'pointer-events-none translate-x-2 opacity-0'
                } ${isActive ? 'text-accent' : 'text-subtle'}`}
              >
                {sec.num} · {sec.label}
              </span>
              <span
                className={`block h-[1.5px] transition-all duration-300 ${
                  isActive
                    ? 'w-8 bg-accent shadow-[0_0_8px_var(--color-accent)]'
                    : isHovered
                    ? 'w-6 bg-fg'
                    : 'w-3.5 bg-line-strong'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas/97 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col divide-y divide-line border-y border-line">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-baseline justify-between py-5 text-left"
                  >
                    <span
                      className={`font-display text-3xl font-semibold tracking-tight ${
                        isActive ? 'text-accent' : 'text-fg'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mono-label text-xs text-faint">{item.num}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayIntro();
                }}
                className="mono-label flex items-center gap-2 border border-line-strong px-4 py-2.5 text-[0.62rem] text-subtle"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay intro
              </button>
              <span className="mono-label text-[0.58rem] text-faint">INDIA · PGP ’27</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Custom magnetic ring cursor for desktop fine pointers */
export function MagneticCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [data-cursor="interactive"]'
      );
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`magnetic-ring ${hovering ? 'is-hovering' : ''}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: `translate3d(${pos.x - (hovering ? 25 : 16)}px, ${
          pos.y - (hovering ? 25 : 16)
        }px, 0)`,
      }}
    />
  );
}
