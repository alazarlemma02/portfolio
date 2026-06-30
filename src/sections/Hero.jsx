import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';
import { SiGithub, SiUpwork } from 'react-icons/si';
import { TbClock24, TbMail, TbMoon, TbSun } from 'react-icons/tb';
import { contactLinks, navItems } from '../data/portfolio';
import { fadeIn, fadeUp, stagger } from '../lib/motion';

const socialIcons = {
  Email: TbMail,
  LinkedIn: FaLinkedinIn,
  Telegram: FaTelegramPlane,
  GitHub: SiGithub,
  Upwork: SiUpwork,
};

function CrownIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 16 2-8 5 5 5-5 2 8H5z" />
      <path d="M5 19h14" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3 2.7 5.47 6.03.88-4.36 4.25 1.03 6-5.4-2.84-5.4 2.84 1.03-6-4.36-4.25 6.03-.88L12 3z" />
    </svg>
  );
}

function UpworkBadge({ icon, children, filled = false }) {
  return (
    <motion.div
      className="inline-flex items-center gap-2 rounded-full bg-navy px-3 py-2 text-white"
      whileHover={{ y: -2, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
    >
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full border ${
          filled ? 'border-white/20 bg-white/10 text-white' : 'border-white/30 bg-white text-navy'
        }`}
      >
        {icon}
      </span>
      <span className="text-sm font-bold text-white">{children}</span>
    </motion.div>
  );
}

function UpworkBadgeRow() {
  return (
    <motion.div
      className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: 0.25,
          },
        },
      }}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0 },
        }}
      >
        <UpworkBadge icon={<CrownIcon />}>100% Job Success</UpworkBadge>
      </motion.div>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0 },
        }}
      >
        <UpworkBadge icon={<StarIcon />} filled>
          Top Rated
        </UpworkBadge>
      </motion.div>
    </motion.div>
  );
}

function CountUp({ target = 100, duration = 1200 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = window.setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        window.clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => window.clearInterval(timer);
  }, [duration, target]);

  return <span>{count}%</span>;
}

function Hero({ theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    function updateScrolled() {
      setIsScrolled(window.scrollY > 10);
    }

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });

    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  useEffect(() => {
    let frameId = 0;
    const sectionIds = ['about', 'education', 'experience', 'projects', 'skills', 'contact'];

    function updateActiveSection() {
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      const currentSection = sections.reduce((current, section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        if (sectionTop <= scrollPosition) {
          return section;
        }

        return current;
      }, null);

      setActiveSection(currentSection?.id ?? 'top');
    }

    function scheduleActiveSectionUpdate() {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveSection);
    }

    scheduleActiveSectionUpdate();
    window.addEventListener('scroll', scheduleActiveSectionUpdate, { passive: true });
    window.addEventListener('resize', scheduleActiveSectionUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleActiveSectionUpdate);
      window.removeEventListener('resize', scheduleActiveSectionUpdate);
    };
  }, []);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    }

    function closeOnDesktop() {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    }

    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnDesktop);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    function closeOnOutsideClick(event) {
      if (!event.target.closest('[data-mobile-menu-root]')) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
    };
  }, [isMobileMenuOpen]);

  function selectSection(sectionId) {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="hero-texture relative pt-[73px]">
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-line bg-white/95 shadow-sm backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent'
        }`}
        aria-label="Primary navigation"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-6 lg:px-8">
          <a href="#top" className="focus-ring text-base font-extrabold text-ink">
            AL
          </a>
          <div className="flex items-center gap-4" data-mobile-menu-root>
            <div className="hidden items-center gap-7 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => selectSection(item.href.slice(1))}
                  className={`nav-link focus-ring text-sm font-medium transition ${
                    activeSection === item.href.slice(1)
                      ? 'nav-link-active text-accent'
                      : 'text-muted'
                  }`}
                  aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-3 border-l border-line pl-5">
                {contactLinks
                  .filter((link) => socialIcons[link.label])
                  .map((link) => {
                    const Icon = socialIcons[link.label];

                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="focus-ring text-muted transition hover:text-accent"
                        aria-label={link.label}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className={`theme-toggle focus-ring ${theme === 'dark' ? 'theme-toggle-dark' : ''}`}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
            >
              <span className="theme-toggle-track" aria-hidden="true">
                <motion.span
                  className="theme-toggle-thumb"
                  layout
                  transition={{ type: 'spring', stiffness: 430, damping: 30 }}
                />
              </span>
              <motion.span
                key={theme}
                className="theme-toggle-icon"
                initial={{ opacity: 0, rotate: -40, scale: 0.72 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 40, scale: 0.72 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {theme === 'dark' ? (
                  <TbSun className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <TbMoon className="h-5 w-5" aria-hidden="true" />
                )}
              </motion.span>
            </button>
            <button
              type="button"
              className={`mobile-menu-button focus-ring md:hidden ${
                isMobileMenuOpen ? 'mobile-menu-button-open' : ''
              }`}
              onClick={() => setIsMobileMenuOpen((current) => !current)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span className="mobile-menu-button-grid" aria-hidden="true">
                <motion.span
                  className="mobile-menu-dot mobile-menu-dot-one"
                  animate={
                    isMobileMenuOpen ? { x: 8, y: 8, scale: 0.72 } : { x: 0, y: 0, scale: 1 }
                  }
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                />
                <motion.span
                  className="mobile-menu-dot mobile-menu-dot-two"
                  animate={
                    isMobileMenuOpen ? { rotate: 45, scaleX: 2.2 } : { rotate: 0, scaleX: 1 }
                  }
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                />
                <motion.span
                  className="mobile-menu-dot mobile-menu-dot-three"
                  animate={
                    isMobileMenuOpen ? { x: -8, y: -8, scale: 0.72 } : { x: 0, y: 0, scale: 1 }
                  }
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                />
                <motion.span
                  className="mobile-menu-slash"
                  animate={
                    isMobileMenuOpen
                      ? { opacity: 1, rotate: -45, scaleX: 1 }
                      : { opacity: 0, rotate: -45, scaleX: 0.3 }
                  }
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              className="mobile-nav-panel md:hidden"
              data-mobile-menu-root
              initial={shouldReduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-nav-links">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className={`mobile-nav-link focus-ring ${
                      activeSection === item.href.slice(1) ? 'mobile-nav-link-active' : ''
                    }`}
                    aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
                    onClick={() => selectSection(item.href.slice(1))}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18, delay: index * 0.025 }}
                  >
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </div>
              <div className="mobile-nav-socials">
                {contactLinks
                  .filter((link) => socialIcons[link.label])
                  .map((link) => {
                    const Icon = socialIcons[link.label];

                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="mobile-nav-social focus-ring"
                        aria-label={link.label}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section id="top" className="section-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_340px] lg:items-start">
          <motion.div
            className="max-w-4xl"
            variants={stagger}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="show"
          >
            <motion.div variants={fadeUp}>
              <div>
                <motion.p
                  variants={fadeUp}
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6FDA44]"
                >
                  Upwork Top Rated
                </motion.p>
                <motion.p
                  variants={fadeUp}
                  className="mt-1 text-[5rem] font-extrabold leading-[0.9] text-[#6FDA44]"
                >
                  <CountUp />
                </motion.p>
                <motion.p variants={fadeUp} className="mt-3 text-xl font-semibold text-ink">
                  Job Success Score
                </motion.p>
              </div>
              <UpworkBadgeRow />
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-10 text-6xl font-extrabold uppercase leading-none text-ink sm:text-7xl lg:text-[5rem]"
            >
              Alazar Keneni
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-accent"
            >
              Software Engineer | Digital Innovation & AI
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.75] text-muted sm:text-xl"
            >
              I build backend systems that hold up, and I think in terms of what the business needs.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-white transition hover:bg-navy"
              >
                View My Works
              </a>
              <a
                href="#contact"
                className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md border border-accent px-6 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white"
              >
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          <motion.aside
            className="contact-panel dark-modern-card w-full rounded-lg bg-navy p-7 text-white shadow-soft"
            variants={fadeIn}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="show"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CC9E3]">
              Direct contact
            </p>
            <p className="mt-3 text-3xl font-bold">Let’s talk backend work</p>
            <div className="mt-8 grid gap-3">
              <div className="contact-panel-row contact-panel-row-blue">
                <div className="flex items-start gap-3">
                  <span className="contact-panel-icon">
                    <TbMail className="h-5 w-5 text-[#9CC9E3]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm text-[#C9DCE8]">Email</p>
                    <a
                      className="focus-ring mt-1 inline-block font-semibold text-white"
                      href="mailto:alazar03lemma@gmail.com"
                    >
                      alazar03lemma@gmail.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-panel-row contact-panel-row-blue">
                <div className="flex items-start gap-3">
                  <span className="contact-panel-icon">
                    <TbClock24 className="h-5 w-5 text-[#9CC9E3]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm text-[#C9DCE8]">Response</p>
                    <a
                      className="focus-ring mt-1 inline-block font-semibold text-white"
                      href="#contact"
                    >
                      Within 24 hours
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-panel-row contact-panel-row-upwork">
                <div className="flex items-start gap-3">
                  <span className="contact-panel-icon contact-panel-icon-upwork">
                    <SiUpwork className="h-5 w-5 text-[#6FDA44]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm text-[#6FDA44]">Upwork</p>
                    <p className="mt-1 font-semibold">Top Rated, 100% Job Success Score</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </section>
    </header>
  );
}

export default Hero;
