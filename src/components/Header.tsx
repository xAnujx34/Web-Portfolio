import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig, type ThemeMode } from '../config/site';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      firstDrawerLinkRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[var(--border-subtle)] transition-colors duration-150 ${
        isScrolled
          ? 'bg-[var(--bg-primary)]/95 backdrop-blur-sm'
          : 'bg-[var(--bg-primary)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 rounded bg-[var(--bg-secondary)] border border-[var(--border-strong)] flex items-center justify-center font-headline text-base md:text-lg font-bold text-[var(--accent-primary)] shrink-0">
            {siteConfig.monogram}
          </span>
          <span className="font-headline text-base md:text-lg font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0">
            {siteConfig.name}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-t-sm ${
                  isActive
                    ? 'font-semibold text-[var(--accent-primary)] border-[var(--accent-primary)]'
                    : 'font-medium text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] font-semibold text-sm hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] transition-opacity duration-150 whitespace-nowrap shrink-0"
          >
            Get a Free Quote
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobileNavDrawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-[var(--bg-secondary)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-150 shrink-0"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <nav
        id="mobileNavDrawer"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileOpen}
        className={`lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 overflow-hidden transition-[max-height,opacity,padding] duration-200 ease-out ${
          mobileOpen
            ? 'max-h-[420px] py-4 opacity-100 pointer-events-auto'
            : 'max-h-0 py-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <div className="flex flex-col gap-1">
          {siteConfig.navLinks.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                ref={idx === 0 ? firstDrawerLinkRef : undefined}
                href={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2.5 px-2 rounded text-base transition-colors ${
                  isActive
                    ? 'font-semibold text-[var(--accent-primary)] bg-[var(--bg-elevated)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleNavClick('contact')}
            className="mt-2 py-3 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] text-center font-semibold text-sm"
          >
            Get a Free Quote
          </a>
        </div>
      </nav>
    </header>
  );
}
