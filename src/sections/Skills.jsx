import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  SiDart,
  SiDjango,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGithub,
  SiGit,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRuby,
  SiStreamlit,
  SiSupabase,
} from 'react-icons/si';
import { TbApi, TbBrain, TbFileText, TbNetwork, TbRobot, TbTestPipe } from 'react-icons/tb';
import { skillGroups } from '../data/portfolio';
import { fadeUp, scaleIn, stagger } from '../lib/motion';

const icons = {
  Backend: <path d="M4 7h16M4 12h16M4 17h16M7 7v10M17 7v10" />,
  Frontend: <path d="M4 5h16v11H4zM8 21h8M12 16v5" />,
  Mobile: (
    <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 18h2" />
  ),
  'AI & ML': (
    <path d="M8 8h8v8H8zM12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />
  ),
  Infrastructure: <path d="M4 8h16v8H4zM7 8V5h10v3M8 16v3M16 16v3M8 12h.01M12 12h.01M16 12h.01" />,
  Workflow: <path d="M7 7h4v4H7zM13 13h4v4h-4zM11 9h3a3 3 0 0 1 3 3v1M13 15h-3a3 3 0 0 1-3-3v-1" />,
};

const descriptions = {
  Backend: 'Where I spend most of my time.',
  Frontend: 'What I use when the product needs a clear interface.',
  Mobile: 'Flutter and Firebase for practical app delivery.',
  'AI & ML': 'Applied ML and AI-assisted workflows for sharper learning tools.',
  Infrastructure: 'The delivery layer: containers, data stores, and source control.',
  Workflow: 'How I keep remote work clear, documented, and moving.',
};

const skillMeta = {
  Backend: { label: 'Core strength', level: 94 },
  Frontend: { label: 'Product UI', level: 78 },
  Mobile: { label: 'App delivery', level: 82 },
  'AI & ML': { label: 'Applied AI', level: 76 },
  Infrastructure: { label: 'Ship-ready', level: 80 },
  Workflow: { label: 'Delivery rhythm', level: 88 },
};

const skillStats = [
  { value: '2', label: 'Primary backend stacks' },
  { value: '5', label: 'Delivery areas' },
  { value: 'AI+', label: 'Augmented workflow' },
];

const railCopies = [0, 1, 2, 3];

const skillIcons = {
  'Ruby on Rails': SiRuby,
  'Django REST Framework': SiDjango,
  'REST APIs': TbApi,
  'Automated testing': TbTestPipe,
  ActiveRecord: TbNetwork,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  React: SiReact,
  'Next.js': SiNextdotjs,
  JavaScript: SiJavascript,
  'React components': TbFileText,
  Flutter: SiFlutter,
  Dart: SiDart,
  Firebase: SiFirebase,
  'Machine learning': TbBrain,
  'Collaborative filtering': TbNetwork,
  Streamlit: SiStreamlit,
  Python: SiPython,
  'AI-assisted development': TbRobot,
  Docker: SiDocker,
  Supabase: SiSupabase,
  Git: SiGit,
  GitHub: SiGithub,
  'Agile/Scrum': TbNetwork,
  'Remote collaboration': TbRobot,
  'Technical documentation': TbFileText,
};

function SkillIcon({ name }) {
  return (
    <svg
      className="h-6 w-6 text-[#6FDA44]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="skills-section scroll-mt-20">
      <div className="section-shell">
        <motion.div
          className="scroll-reveal"
          variants={fadeUp}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CC9E3]">
            Skills
          </p>
          <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-normal sm:text-4xl">
                Tools I use to ship and maintain systems
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#C9DCE8]">
                Backend-first, with enough frontend, mobile, AI, and delivery tooling to carry
                products from idea to working software.
              </p>
            </div>
            <div className="skill-stats-panel">
              {skillStats.map((stat) => (
                <div key={stat.label} className="skill-stat">
                  <span className="skill-stat-value">{stat.value}</span>
                  <span className="skill-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {skillGroups.map((group, index) => (
            <motion.section
              key={group.name}
              className="skill-card scroll-reveal rounded-md p-6 transition-colors duration-200"
              variants={scaleIn}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            >
              <div className="flex items-center gap-3">
                <span className="skill-icon-shell">
                  <SkillIcon name={group.name} />
                </span>
                <div>
                  <p className="skill-card-kicker">{skillMeta[group.name]?.label}</p>
                  <h3 className="text-lg font-bold">{group.name}</h3>
                </div>
              </div>
              {descriptions[group.name] && (
                <p className="mt-3 text-sm leading-6 text-[#C9DCE8]">{descriptions[group.name]}</p>
              )}
              <div className="skill-meter mt-5" aria-hidden="true">
                <span style={{ width: `${skillMeta[group.name]?.level ?? 70}%` }} />
              </div>
              <SkillRail group={group} shouldReduceMotion={shouldReduceMotion} />
            </motion.section>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SkillRail({ group, shouldReduceMotion }) {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const [isButtonActive, setIsButtonActive] = useState(false);

  function getLoopPoint() {
    const track = trackRef.current;
    const firstSet = track?.querySelector('.skill-tool-set');

    if (!track || !firstSet) {
      return 0;
    }

    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '0') || 0;

    return firstSet.getBoundingClientRect().width + gap;
  }

  useEffect(() => {
    const track = trackRef.current;

    if (!track || shouldReduceMotion || isButtonActive) {
      return undefined;
    }

    let animationFrame;
    let previousTime;

    function tick(timestamp) {
      if (previousTime === undefined) {
        previousTime = timestamp;
      }

      const elapsed = timestamp - previousTime;
      previousTime = timestamp;
      const loopPoint = getLoopPoint();

      offsetRef.current += elapsed * 0.025;

      if (loopPoint > 0 && offsetRef.current >= loopPoint) {
        offsetRef.current -= loopPoint;
      }

      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      animationFrame = window.requestAnimationFrame(tick);
    }

    animationFrame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [isButtonActive, shouldReduceMotion]);

  function moveRail(direction) {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const loopPoint = getLoopPoint();
    const step = Math.min(220, track.parentElement?.clientWidth * 0.75 || 180);

    offsetRef.current += direction * step;

    if (loopPoint > 0) {
      if (offsetRef.current < 0) {
        offsetRef.current += loopPoint;
      }

      if (offsetRef.current >= loopPoint) {
        offsetRef.current -= loopPoint;
      }
    }

    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  }

  return (
    <div className="skill-tool-rail mt-4" aria-label={`${group.name} tools`}>
      <button
        type="button"
        className="skill-rail-arrow"
        aria-label={`Scroll ${group.name} tools left`}
        onClick={() => moveRail(-1)}
        onMouseEnter={() => setIsButtonActive(true)}
        onMouseLeave={() => setIsButtonActive(false)}
        onFocus={() => setIsButtonActive(true)}
        onBlur={() => setIsButtonActive(false)}
      >
        &lt;
      </button>
      <div className="skill-tool-window">
        <div ref={trackRef} className="skill-tool-track">
          {railCopies.map((copy) => (
            <div key={copy} className="skill-tool-set" aria-hidden={copy > 0 ? 'true' : undefined}>
              {group.skills.map((skill, skillIndex) => (
                <SkillChip key={`${skill}-${copy}`} skill={skill} primary={skillIndex < 2} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="skill-rail-arrow"
        aria-label={`Scroll ${group.name} tools right`}
        onClick={() => moveRail(1)}
        onMouseEnter={() => setIsButtonActive(true)}
        onMouseLeave={() => setIsButtonActive(false)}
        onFocus={() => setIsButtonActive(true)}
        onBlur={() => setIsButtonActive(false)}
      >
        &gt;
      </button>
    </div>
  );
}

function SkillChip({ skill, primary = false }) {
  const Icon = skillIcons[skill] || TbFileText;

  return (
    <span
      className={`skill-chip inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm text-navy ${
        primary
          ? 'skill-chip-primary border-navy bg-white font-semibold'
          : 'skill-chip-supporting border-white/40 bg-white/90 font-medium'
      }`}
    >
      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
      {skill}
    </span>
  );
}

export default Skills;
