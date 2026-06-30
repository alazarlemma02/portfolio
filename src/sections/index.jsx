import { motion } from 'framer-motion';
import About from './About.jsx';
import Contact from './Contact.jsx';
import Education from './Education.jsx';
import Experience from './Experience.jsx';
import Hero from './Hero.jsx';
import Projects from './Projects.jsx';
import Skills from './Skills.jsx';

function SectionFrame({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0.96, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function PortfolioSections({ theme, onToggleTheme }) {
  return (
    <>
      <Hero theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <SectionFrame>
          <About />
        </SectionFrame>
        <SectionFrame>
          <Education />
        </SectionFrame>
        <SectionFrame>
          <Experience />
        </SectionFrame>
        <SectionFrame>
          <Projects />
        </SectionFrame>
        <SectionFrame>
          <Skills />
        </SectionFrame>
        <SectionFrame>
          <Contact />
        </SectionFrame>
      </main>
    </>
  );
}

export default PortfolioSections;
