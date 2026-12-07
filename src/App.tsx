import { useCallback, useState } from 'react';
import { About } from './components/About';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { type EnquiryPreselection } from './components/EnquiryForm';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Pricing } from './components/Pricing';
import { PrivacyModal } from './components/PrivacyModal';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { Workflow } from './components/Workflow';
import { maintenancePlan, type PricingPackage } from './data/pricing';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [preselection, setPreselection] = useState<EnquiryPreselection | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('enquiry-name');
      nameInput?.focus({ preventScroll: true });
    }, 350);
  }, [prefersReducedMotion]);

  const handleSelectService = useCallback(
    (serviceFormValue: string) => {
      setPreselection({
        service: serviceFormValue,
        selectionSource: 'service',
        timestamp: Date.now(),
      });
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleSelectPackage = useCallback(
    (pkg: PricingPackage) => {
      setPreselection({
        packageName: pkg.formValue,
        service: pkg.suggestedService,
        budget: pkg.suggestedBudget,
        selectionSource: 'pricing',
        timestamp: Date.now(),
      });
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleSelectMaintenance = useCallback(() => {
    setPreselection({
      service: maintenancePlan.formServiceValue,
      packageName: maintenancePlan.formPackageValue,
      budget: 'Below ₹2,000',
      selectionSource: 'maintenance',
      timestamp: Date.now(),
    });
    scrollToContact();
  }, [scrollToContact]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded focus:bg-[var(--accent-primary)] focus:text-[var(--accent-on)] focus:font-semibold focus:text-sm"
      >
        Skip to main content
      </a>

      <CustomCursor />

      <AnimatedBackground>
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="flex-1">
          <Hero />
          <Projects />
          <Services onSelectService={handleSelectService} />
          <WhyWorkWithMe />
          <Pricing
            onSelectPackage={handleSelectPackage}
            onSelectMaintenance={handleSelectMaintenance}
          />
          <Workflow />
          <About />
          <FAQ />
          <Contact
            preselection={preselection}
            onClearPreselection={() => setPreselection(null)}
            onOpenPrivacy={() => setPrivacyOpen(true)}
          />
        </main>

        <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      </AnimatedBackground>

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
