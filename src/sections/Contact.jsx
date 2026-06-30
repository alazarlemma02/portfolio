import { motion, useReducedMotion } from 'framer-motion';
import { FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';
import { SiGithub, SiUpwork } from 'react-icons/si';
import { TbArrowUpRight, TbMail, TbSend } from 'react-icons/tb';
import { contactLinks } from '../data/portfolio';
import { fadeUp, stagger } from '../lib/motion';

const contactIcons = {
  Email: TbMail,
  LinkedIn: FaLinkedinIn,
  Telegram: FaTelegramPlane,
  GitHub: SiGithub,
  Upwork: SiUpwork,
};

const contactDescriptions = {
  Email: 'Best for project briefs and role conversations.',
  Telegram: 'Fastest path for quick back-and-forth.',
  LinkedIn: 'Professional profile and network.',
  GitHub: 'Code, projects, and experiments.',
  Upwork: 'Freelance profile and client work.',
};

function ContactAction({ link, index, shouldReduceMotion }) {
  const Icon = contactIcons[link.label] || TbArrowUpRight;
  const isExternal = link.href.startsWith('http');

  return (
    <motion.a
      href={link.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={`contact-action-card focus-ring contact-action-${link.label.toLowerCase()}`}
      variants={fadeUp}
      custom={index}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -5,
              rotate: -0.2,
              transition: { type: 'spring', stiffness: 320, damping: 22 },
            }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
    >
      <span className="contact-action-icon">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="contact-action-content">
        <span className="contact-action-label">{link.label}</span>
        <span className="contact-action-value">{link.value}</span>
        <span className="contact-action-description">{contactDescriptions[link.label]}</span>
      </span>
      <TbArrowUpRight className="contact-action-arrow h-5 w-5" aria-hidden="true" />
    </motion.a>
  );
}

function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="contact-section scroll-mt-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <motion.div
          className="scroll-reveal"
          variants={stagger}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p
            variants={fadeUp}
            className="contact-label text-[11px] font-semibold uppercase tracking-[0.16em]"
          >
            Contact
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="contact-title mt-4 max-w-xl text-[2.6rem] font-extrabold leading-[1.05] sm:text-5xl"
          >
            Pick a channel. I’ll meet you there.
          </motion.h2>
          <motion.p variants={fadeUp} className="contact-copy mt-5 max-w-xl text-base leading-8">
            I’m open to backend engineering roles, system architecture work, and long-term client
            partnerships. Email is best for detail; Telegram is best when the conversation needs to
            move quickly.
          </motion.p>

          <motion.div className="contact-pulse-note mt-8" variants={fadeUp}>
            <TbSend className="h-5 w-5" aria-hidden="true" />
            <span>Response target: within 24 hours</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="contact-actions-panel scroll-reveal"
          variants={stagger}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {contactLinks.map((link, index) => (
              <ContactAction
                key={link.label}
                link={link}
                index={index}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
