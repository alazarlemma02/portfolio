import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { projects } from '../data/portfolio';
import { fadeUp, scaleIn, stagger } from '../lib/motion';

const spotlightVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 72 : -72,
    scale: 0.965,
    filter: 'blur(8px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -72 : 72,
    scale: 0.975,
    filter: 'blur(8px)',
  }),
};

function getTagClass(tag) {
  if (tag.includes('Chrome') || tag.includes('AI-assisted DSA')) {
    return 'project-tag-thinkflow';
  }

  if (
    tag.includes('Python') ||
    tag.includes('Scikit') ||
    tag.includes('Streamlit') ||
    tag.includes('Collaborative')
  ) {
    return 'bg-amber-50 text-amber-700';
  }

  if (tag.includes('Docker') || tag.includes('Supabase')) {
    return 'bg-slate-100 text-slate-600';
  }

  return 'bg-[#EAF2F7] text-accent';
}

function ThinkFlowIcon() {
  return (
    <span
      className="thinkflow-logo-badge inline-flex h-12 w-12 items-center justify-center rounded-md"
      aria-hidden="true"
    >
      <img
        src={`${import.meta.env.BASE_URL}thinkflow-logo.png`}
        alt=""
        className="h-9 w-9 object-contain"
      />
    </span>
  );
}

function ProjectCard({
  project,
  index,
  featured = false,
  shouldReduceMotion,
  spotlightDirection = 1,
}) {
  const hasLink = project.href && project.href !== '#';
  const Card = hasLink ? motion.a : motion.article;
  const featuredMotionProps = featured
    ? {
        custom: spotlightDirection,
        variants: spotlightVariants,
        initial: shouldReduceMotion ? false : 'enter',
        animate: 'center',
        exit: shouldReduceMotion ? undefined : 'exit',
      }
    : {
        variants: scaleIn,
      };

  return (
    <Card
      className={`scroll-reveal modern-card flex flex-col rounded-md p-6 ${
        featured ? 'featured-project-card min-h-72 md:p-8' : 'min-h-64'
      } ${project.name === 'ThinkFlow' ? 'thinkflow-project-card' : ''}`}
      href={hasLink ? project.href : undefined}
      target={hasLink ? '_blank' : undefined}
      rel={hasLink ? 'noreferrer' : undefined}
      {...featuredMotionProps}
      transition={{
        duration: featured ? 0.58 : 0.2,
        delay: featured || shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        shouldReduceMotion ? undefined : { y: -4, boxShadow: '0 12px 32px rgba(26,82,118,0.12)' }
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          {project.name === 'ThinkFlow' && <p className="thinkflow-kicker">Chrome Extension</p>}
          <h3 className="text-2xl font-extrabold text-ink">{project.name}</h3>
          {project.name === 'ThinkFlow' && (
            <p className="thinkflow-subtitle">Flow through problems. Master the logic.</p>
          )}
        </div>
        {project.name === 'ThinkFlow' && <ThinkFlowIcon />}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-md px-3 py-1 text-sm font-semibold ${getTagClass(tag)}`}
          >
            {tag}
          </span>
        ))}
      </div>
      <p
        className={`${featured ? 'mt-6 max-w-3xl text-lg leading-8' : 'mt-5 leading-7'} text-muted`}
      >
        {project.description}
      </p>
      {hasLink && <span className="mt-auto pt-6 text-sm font-bold text-accent">View project</span>}
    </Card>
  );
}

function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [spotlightDirection, setSpotlightDirection] = useState(1);
  const [isSpotlightPaused, setIsSpotlightPaused] = useState(false);
  const featuredProject = projects[activeProjectIndex];
  const otherProjects = useMemo(
    () => projects.filter((_, index) => index !== activeProjectIndex),
    [activeProjectIndex]
  );

  useEffect(() => {
    if (shouldReduceMotion || isSpotlightPaused || projects.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSpotlightDirection(1);
      setActiveProjectIndex((currentIndex) => (currentIndex + 1) % projects.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isSpotlightPaused, shouldReduceMotion]);

  function showProject(index) {
    if (index === activeProjectIndex) {
      return;
    }

    setSpotlightDirection(index > activeProjectIndex ? 1 : -1);
    setActiveProjectIndex(index);
  }

  return (
    <section id="projects" className="section-shell scroll-mt-20">
      <motion.div
        className="scroll-reveal"
        variants={fadeUp}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="section-label">Projects</p>
        <h2 className="section-title">Selected technical work</h2>
      </motion.div>

      <motion.div
        className={`project-spotlight mt-10 ${isSpotlightPaused ? 'project-spotlight-paused' : ''}`}
        variants={stagger}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        onMouseEnter={() => setIsSpotlightPaused(true)}
        onMouseLeave={() => setIsSpotlightPaused(false)}
        onFocusCapture={() => setIsSpotlightPaused(true)}
        onBlurCapture={() => setIsSpotlightPaused(false)}
      >
        <div className="project-spotlight-stage">
          <AnimatePresence custom={spotlightDirection}>
            <ProjectCard
              key={featuredProject.name}
              project={featuredProject}
              index={0}
              featured
              shouldReduceMotion={shouldReduceMotion}
              spotlightDirection={spotlightDirection}
            />
          </AnimatePresence>
        </div>
        <div
          className="project-spotlight-controls"
          role="group"
          aria-label="Choose featured project"
        >
          {projects.map((project, index) => (
            <button
              key={project.name}
              type="button"
              className={`project-spotlight-dot ${
                index === activeProjectIndex ? 'project-spotlight-dot-active' : ''
              }`}
              aria-label={`Feature ${project.name}`}
              onClick={() => showProject(index)}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        className="mt-5 grid gap-5 md:grid-cols-2"
        variants={stagger}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {otherProjects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index + 1}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </motion.div>
    </section>
  );
}

export default Projects;
