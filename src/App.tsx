import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroOverlay } from './components/IntroOverlay';
import {
  MagneticCursor,
  NAV_SECTIONS,
  NavigationChrome,
} from './components/NavigationChrome';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('ak-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [introDone, setIntroDone] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('ak-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0c0a' : '#f5f3ec');
  }, [theme]);

  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setIntroDone(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroDone(false);
    setShowIntro(true);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-canvas text-fg">
        {/* Ambient atmosphere & film grain */}
        <div className="ambient-backdrop" aria-hidden="true" />
        <div className="grain-overlay" aria-hidden="true" />

        {/* Intro Animation Overlay */}
        <IntroOverlay visible={showIntro} onComplete={handleIntroComplete} />

        {/* Fixed Navigation, Seam Cable & Tick Rail */}
        <NavigationChrome
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onReplayIntro={handleReplayIntro}
        />

        {/* Subtle Custom Magnetic Cursor (desktop only) */}
        <MagneticCursor />

        <main className="relative z-10">
          <HeroSection introDone={introDone} />
          <WorkSection />
          <ExperienceSection />
          <SkillsSection />
          <AboutSection />
          <ContactSection onReplayIntro={handleReplayIntro} />
        </main>
      </div>
    </MotionConfig>
  );
}
