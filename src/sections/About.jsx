import { motion } from 'framer-motion';
import { TbCheck, TbClock, TbStar, TbUsers } from 'react-icons/tb';
import { fadeUp, slideLeft, stagger } from '../lib/motion';

const statCards = [
  {
    icon: TbCheck,
    label: '100% JSS',
    descriptor: 'Upwork Job Success Score',
  },
  {
    icon: TbClock,
    label: '< 24h',
    descriptor: 'Average response time',
  },
  {
    icon: TbUsers,
    label: '70+',
    descriptor: 'Developer community members led',
  },
  {
    icon: TbStar,
    label: 'Top Rated',
    descriptor: 'Upwork talent tier',
  },
];

function About() {
  return (
    <section id="about" className="section-shell scroll-mt-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <motion.div
          className="scroll-reveal"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="section-label">About</p>
          <h2 className="section-title">Engineering that thinks like a business</h2>
          <div className="mt-7 space-y-5 text-[1.0625rem] leading-[1.75] text-muted">
            <motion.p variants={fadeUp}>
              I started my career inside the engineering team at Mentor Knowledge Solutions, where I
              learned how backend systems behave when real teams depend on them: data has to move
              cleanly, performance matters, and small technical decisions can affect an entire
              workflow.
            </motion.p>
            <motion.p variants={fadeUp}>
              Since then I've worked with clients remotely on Upwork, earning Top Rated status and
              100% Job Success Score. I completed a fully remote Business Administration degree from
              University of the People while delivering client work across three continents, so I
              bring both engineering judgment and business context to the work.
            </motion.p>
          </div>
        </motion.div>

        <motion.aside
          className="scroll-reveal grid content-start gap-4"
          variants={slideLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.label}
                className="about-stat-card rounded-lg border p-3"
                whileHover={{ x: 4, y: -2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-lg font-extrabold leading-tight text-ink">{card.label}</p>
                    <p className="mt-1 text-xs font-medium leading-5 text-muted">
                      {card.descriptor}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.aside>
      </div>
    </section>
  );
}

export default About;
