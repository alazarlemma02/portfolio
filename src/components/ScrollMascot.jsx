import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

const mascotSections = [
  {
    id: 'top',
    side: 'right',
    message: 'Hi, I am Alazar. Take a quick look around.',
    tone: 'intro',
  },
  {
    id: 'about',
    side: 'left',
    message: 'This part gives the short version of how I think.',
    tone: 'navy',
  },
  {
    id: 'education',
    side: 'right',
    message: 'Two tracks: software craft and business sense.',
    tone: 'blue',
  },
  {
    id: 'experience',
    side: 'left',
    message: 'Work history is where the backend story starts.',
    tone: 'green',
  },
  {
    id: 'projects',
    side: 'right',
    message: 'The projects show how the ideas became real.',
    tone: 'navy',
  },
  {
    id: 'skills',
    side: 'left',
    message: 'Here are the tools I reach for most often.',
    tone: 'blue',
  },
  {
    id: 'contact',
    side: 'right',
    message: 'Ready when you are. Email or Upwork both work.',
    tone: 'green',
  },
];

function MiniAlMascot({ tone }) {
  return (
    <svg
      className={`mini-al mini-al-${tone}`}
      viewBox="0 0 120 132"
      role="img"
      aria-labelledby="mini-al-title"
    >
      <title id="mini-al-title">Mini Alazar guide</title>
      <ellipse className="mini-al-shadow" cx="60" cy="122" rx="34" ry="7" />
      <path className="mini-al-hoodie" d="M27 111c2-23 15-36 33-36s31 13 33 36H27Z" />
      <path className="mini-al-neck" d="M50 70h20v15c0 5-4 9-10 9s-10-4-10-9V70Z" />
      <circle className="mini-al-face" cx="60" cy="49" r="31" />
      <path
        className="mini-al-hair"
        d="M30 49c1-22 14-35 32-35 15 0 27 9 29 25-9-7-20-10-33-8-10 1-18 7-28 18Z"
      />
      <circle className="mini-al-ear" cx="31" cy="53" r="7" />
      <circle className="mini-al-ear" cx="89" cy="53" r="7" />
      <circle className="mini-al-eye" cx="50" cy="52" r="3.2" />
      <circle className="mini-al-eye" cx="70" cy="52" r="3.2" />
      <path className="mini-al-smile" d="M52 64c4 4 12 4 16 0" fill="none" strokeLinecap="round" />
      <path className="mini-al-string" d="M53 87v18" />
      <path className="mini-al-string" d="M67 87v18" />
      <rect className="mini-al-laptop" x="38" y="94" width="44" height="24" rx="4" />
      <text className="mini-al-logo" x="60" y="110" textAnchor="middle">
        AL
      </text>
    </svg>
  );
}

function ScrollMascot() {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState('top');

  const activeSection = useMemo(
    () => mascotSections.find((section) => section.id === activeId) ?? mascotSections[0],
    [activeId]
  );

  const activeIndex = useMemo(
    () => mascotSections.findIndex((section) => section.id === activeSection.id),
    [activeSection.id]
  );

  useEffect(() => {
    const sections = mascotSections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!sections.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.18, 0.34, 0.5, 0.66],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <motion.aside
      className={`scroll-mascot scroll-mascot-${activeSection.side}`}
      aria-live="polite"
      style={{
        '--mascot-y': `${30 + (activeIndex % 3) * 14}vh`,
        '--mascot-tilt': activeSection.side === 'left' ? '-3deg' : '3deg',
      }}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        key={activeSection.message}
        className={`scroll-mascot-bubble scroll-mascot-bubble-${activeSection.tone}`}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        {activeSection.message}
      </motion.div>
      <motion.div
        className="scroll-mascot-character"
        style={{ rotate: 'var(--mascot-tilt)' }}
        animate={shouldReduceMotion ? {} : { y: [0, -5, 0] }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <MiniAlMascot tone={activeSection.tone} />
      </motion.div>
    </motion.aside>
  );
}

export default ScrollMascot;
