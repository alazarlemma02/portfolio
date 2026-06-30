import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SiUpwork } from 'react-icons/si';
import { TbArrowDown, TbArrowUp } from 'react-icons/tb';
import { experience } from '../data/portfolio';
import { fadeUp, stagger } from '../lib/motion';

function getCardClass(item) {
  if (item.organization === 'Upwork') {
    return 'upwork-experience-card border-l-4 border-l-[#14A800]';
  }

  if (item.role === 'GDG on Campus Chapter Lead') {
    return 'gdg-experience-card border-l-4 border-l-[#00A67E]';
  }

  if (item.role === 'Mobile Developer Intern') {
    return 'mss-experience-card border-l-4 border-l-[#D85A27]';
  }

  if (item.organization === 'Mentor Knowledge Solutions') {
    return 'mks-experience-card border-l-4 border-l-[#E8B537]';
  }

  return '';
}

function getHoverEffect(item, shouldReduceMotion) {
  if (shouldReduceMotion) {
    return undefined;
  }

  if (item.role === 'GDG on Campus Chapter Lead') {
    return { y: -2 };
  }

  return { y: -6 };
}

function getDateBadgeClass(item) {
  if (item.organization === 'Upwork') {
    return 'experience-date-badge experience-date-upwork';
  }

  if (item.role === 'GDG on Campus Chapter Lead') {
    return 'experience-date-badge experience-date-gdg';
  }

  if (item.organization === 'Mentor Knowledge Solutions') {
    return 'experience-date-badge experience-date-mks';
  }

  if (item.role === 'Mobile Developer Intern') {
    return 'experience-date-badge experience-date-mss';
  }

  return 'experience-date-badge experience-date-default';
}

function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const scrollListRef = useRef(null);
  const [isExperienceScrollable, setIsExperienceScrollable] = useState(false);
  const [isExperienceAtBottom, setIsExperienceAtBottom] = useState(false);
  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  useEffect(() => {
    const scrollList = scrollListRef.current;

    if (!scrollList) {
      return undefined;
    }

    function updateScrollState() {
      const maxScrollTop = scrollList.scrollHeight - scrollList.clientHeight;
      const canScroll = maxScrollTop > 8;

      setIsExperienceScrollable(canScroll);
      setIsExperienceAtBottom(canScroll && scrollList.scrollTop >= maxScrollTop - 16);
    }

    updateScrollState();
    scrollList.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      scrollList.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const scrollList = scrollListRef.current;

    if (!scrollList) {
      return undefined;
    }

    function handleWheel(event) {
      const maxScrollTop = scrollList.scrollHeight - scrollList.clientHeight;
      const isAtTop = scrollList.scrollTop <= 0;
      const isAtBottom = scrollList.scrollTop >= maxScrollTop - 1;
      const isScrollingUp = event.deltaY < 0;
      const isScrollingDown = event.deltaY > 0;

      if ((isAtTop && isScrollingUp) || (isAtBottom && isScrollingDown)) {
        event.preventDefault();
        window.scrollBy({
          top: event.deltaY,
          left: event.deltaX,
          behavior: 'auto',
        });
      }
    }

    scrollList.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      scrollList.removeEventListener('wheel', handleWheel);
    };
  }, []);

  useEffect(() => {
    const scrollList = scrollListRef.current;

    if (!scrollList) {
      return undefined;
    }

    let startY = 0;

    function handleTouchStart(event) {
      startY = event.touches[0]?.clientY ?? 0;
    }

    function handleTouchMove(event) {
      const currentY = event.touches[0]?.clientY ?? startY;
      const deltaY = startY - currentY;
      const maxScrollTop = scrollList.scrollHeight - scrollList.clientHeight;
      const isAtTop = scrollList.scrollTop <= 0;
      const isAtBottom = scrollList.scrollTop >= maxScrollTop - 1;
      const isScrollingUp = deltaY < 0;
      const isScrollingDown = deltaY > 0;

      if ((isAtTop && isScrollingUp) || (isAtBottom && isScrollingDown)) {
        event.preventDefault();
        window.scrollBy({ top: deltaY, behavior: 'auto' });
      }
    }

    scrollList.addEventListener('touchstart', handleTouchStart, { passive: true });
    scrollList.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      scrollList.removeEventListener('touchstart', handleTouchStart);
      scrollList.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  function toggleExperienceScroll() {
    const scrollList = scrollListRef.current;

    if (!scrollList) {
      return;
    }

    scrollList.scrollTo({
      top: isExperienceAtBottom ? 0 : scrollList.scrollHeight,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <section id="experience" className="bg-[#F6F9FB] scroll-mt-20">
      <div className="section-shell">
        <motion.div className="scroll-reveal" {...reveal}>
          <p className="section-label">Experience</p>
          <h2 className="section-title">Recent work, most recent first</h2>
        </motion.div>

        <div className="experience-scroll-frame mt-10 lg:ml-6">
          <motion.div
            ref={scrollListRef}
            className="experience-timeline experience-scroll-list grid gap-5"
            variants={stagger}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {experience.map((item, index) => (
              <motion.article
                key={`${item.role}-${item.organization}`}
                className={`scroll-reveal modern-card relative rounded-md p-6 ${getCardClass(item)}`}
                variants={fadeUp}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={getHoverEffect(item, shouldReduceMotion)}
              >
                <span className="experience-dot" aria-hidden="true" />
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      {item.organization === 'Upwork' && (
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#14A800] shadow-sm ring-1 ring-[#14A800]/20">
                          <SiUpwork className="h-5 w-5 text-white" aria-hidden="true" />
                        </span>
                      )}
                      {item.role === 'GDG on Campus Chapter Lead' && (
                        <span className="gdg-logo-badge inline-flex h-12 w-16 shrink-0 items-center justify-center rounded-md shadow-sm">
                          <img
                            src={`${import.meta.env.BASE_URL}gdg-logo.png`}
                            alt="GDG logo"
                            className="h-8 w-12 object-contain"
                          />
                        </span>
                      )}
                      {item.role === 'Mobile Developer Intern' && (
                        <span className="mss-logo-badge inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-md shadow-sm">
                          <img
                            src={`${import.meta.env.BASE_URL}mss-logo.png`}
                            alt="Micro Sun & Solutions logo"
                            className="h-14 w-14 object-contain"
                          />
                        </span>
                      )}
                      {item.organization === 'Mentor Knowledge Solutions' && (
                        <span className="mks-logo-badge inline-flex h-16 w-12 shrink-0 items-center justify-center rounded-md shadow-sm">
                          <img
                            src={`${import.meta.env.BASE_URL}mks-logo.png`}
                            alt="Mentor Knowledge Solutions logo"
                            className="h-14 w-8 object-contain"
                          />
                        </span>
                      )}
                      <h3 className="text-2xl font-extrabold text-ink">{item.role}</h3>
                    </div>
                    <p className="mt-1 font-semibold text-accent">{item.organization}</p>
                    <p className="mt-1 text-sm text-muted">{item.location}</p>
                    {item.organization === 'Upwork' && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#14A800]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#108A00]">
                          Top Rated
                        </span>
                        <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#108A00] ring-1 ring-[#14A800]/20">
                          100% Job Success
                        </span>
                        <span className="inline-flex items-center rounded-full bg-[#14A800] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                          Available remotely
                        </span>
                      </div>
                    )}
                    {item.role === 'GDG on Campus Chapter Lead' && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#00A67E]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#008060]">
                          Google Developer Groups
                        </span>
                        <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#008060] ring-1 ring-[#00A67E]/20">
                          Campus lead
                        </span>
                        <span className="inline-flex items-center rounded-full bg-[#00A67E] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                          Community
                        </span>
                      </div>
                    )}
                    {item.role === 'Mobile Developer Intern' && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#1A5276]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#1A5276]">
                          Mobile delivery
                        </span>
                        <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#1A5276] ring-1 ring-[#1A5276]/20">
                          Internship
                        </span>
                        <span className="inline-flex items-center rounded-full bg-[#D85A27]/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                          MSS
                        </span>
                      </div>
                    )}
                    {item.organization === 'Mentor Knowledge Solutions' && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="mks-chip mks-chip-gold">Backend systems</span>
                        <span className="mks-chip mks-chip-light">Product projects</span>
                        <span className="mks-chip mks-chip-dark">MKS</span>
                      </div>
                    )}
                  </div>
                  <p className={getDateBadgeClass(item)}>{item.period}</p>
                </div>

                <p className="mt-5 max-w-4xl leading-7 text-muted">{item.details}</p>
              </motion.article>
            ))}
          </motion.div>

          {isExperienceScrollable && (
            <button
              type="button"
              className="experience-scroll-jump"
              onClick={toggleExperienceScroll}
              aria-label={
                isExperienceAtBottom ? 'Scroll experience to top' : 'Scroll experience to bottom'
              }
            >
              {isExperienceAtBottom ? (
                <TbArrowUp className="h-5 w-5" aria-hidden="true" />
              ) : (
                <TbArrowDown className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Experience;
