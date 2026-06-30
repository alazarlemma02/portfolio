import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { additionalCredentials, capabilities, education } from '../data/portfolio';
import { fadeUp, scaleIn, stagger } from '../lib/motion';

function SchoolMark({ item }) {
  if (item.logo) {
    return (
      <div className="uopeople-mark mb-6 rounded-md px-4 py-3">
        <img
          src={`${import.meta.env.BASE_URL}uopeople-logo.png`}
          alt="University of the People logo"
          className="uopeople-logo-img"
        />
      </div>
    );
  }

  return (
    <div className="bits-mark mb-6 rounded-md px-4 py-3">
      <img
        src={`${import.meta.env.BASE_URL}bits-college.png`}
        alt="BITS College logo"
        className="bits-logo-img"
      />
    </div>
  );
}

const capabilityIcons = {
  'ti-building-arch': (
    <>
      <path d="M4 21h16" />
      <path d="M4 10h16" />
      <path d="M6 10v11" />
      <path d="M18 10v11" />
      <path d="M9 21v-7h6v7" />
      <path d="M12 3 4 10h16L12 3z" />
    </>
  ),
  'ti-chart-bar': (
    <>
      <path d="M4 19h16" />
      <path d="M6 16V9" />
      <path d="M12 16V5" />
      <path d="M18 16v-4" />
    </>
  ),
  'ti-robot': (
    <>
      <path d="M7 7h10a2 2 0 0 1 2 2v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a2 2 0 0 1 2-2z" />
      <path d="M12 4v3" />
      <path d="M9 13h.01" />
      <path d="M15 13h.01" />
      <path d="M9 17h6" />
    </>
  ),
};

function CapabilityIcon({ name }) {
  return (
    <svg
      className="h-6 w-6 text-accent"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {capabilityIcons[name]}
    </svg>
  );
}

function EducationCard({ item, featured = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className={`education-degree-card rounded-md border border-[#E2E8F0] bg-white ${
        featured ? 'uopeople-card shadow-soft' : 'bits-card'
      }`}
      variants={scaleIn}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
    >
      <SchoolMark item={item} />
      <p className="font-bold text-accent">{item.school}</p>
      <h3 className="mt-2 text-xl font-bold text-ink">{item.degree}</h3>
      <p className="mt-2 text-sm font-semibold text-ink">{item.period}</p>

      {item.certificates.length > 0 && (
        <div className="mt-5">
          <p className="text-sm font-bold text-ink">Undergraduate Certificates</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {item.certificates.map((certificate) =>
              certificate.href && certificate.href !== '#' ? (
                <a
                  key={certificate.title}
                  href={certificate.href}
                  className="focus-ring inline-flex items-center gap-1 rounded-md bg-[#5B2A6F]/15 px-3 py-1 text-xs font-semibold text-[#5B2A6F] transition hover:bg-[#5B2A6F]/25"
                >
                  {certificate.title}
                  <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span
                  key={certificate.title}
                  className="inline-flex items-center gap-1 rounded-md bg-[#5B2A6F]/15 px-3 py-1 text-xs font-semibold text-[#5B2A6F]"
                >
                  {certificate.title}
                </span>
              )
            )}
          </div>
        </div>
      )}

      {item.note && <p className="mt-5 text-base leading-[1.75] text-muted">{item.note}</p>}
    </motion.article>
  );
}

function CertificationCard() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCredential, setSelectedCredential] = useState(null);
  const activeCredential = additionalCredentials[activeIndex];

  useEffect(() => {
    if (shouldReduceMotion || selectedCredential || additionalCredentials.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % additionalCredentials.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [selectedCredential, shouldReduceMotion]);

  useEffect(() => {
    if (!selectedCredential) {
      return undefined;
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setSelectedCredential(null);
      }
    }

    window.addEventListener('keydown', closeOnEscape);

    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedCredential]);

  return (
    <>
      <motion.article
        className="certification-card rounded-md p-6"
        variants={scaleIn}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      >
        <div className="certification-mark mb-6 rounded-md px-4 py-3">
          <svg
            className="h-7 w-7 text-accent"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 21h8" />
            <path d="M12 17v4" />
            <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
            <path d="M5 6H3v2a4 4 0 0 0 4 4" />
            <path d="M19 6h2v2a4 4 0 0 1-4 4" />
          </svg>
          <div>
            <p className="text-lg font-extrabold text-accent">Certificates</p>
            <p className="text-[11px] font-medium text-muted">Training and coursework</p>
          </div>
        </div>

        <p className="font-bold text-accent">Certifications & Training</p>
        <h3 className="mt-2 text-xl font-bold text-ink">Credential reel</h3>

        <div className="certificate-reel mt-6">
          <AnimatePresence mode="wait">
            <motion.button
              key={activeCredential.title}
              type="button"
              className="certificate-slide focus-ring"
              onClick={() => setSelectedCredential(activeCredential)}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 28, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: -28, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="certificate-slide-kicker">
                {activeCredential.date || 'Coursework'}
              </span>
              <span className="certificate-slide-title">{activeCredential.title}</span>
              <span className="certificate-slide-issuer">{activeCredential.issuer}</span>
              {activeCredential.note && (
                <span className="certificate-slide-note">{activeCredential.note}</span>
              )}
              <span className="certificate-slide-action">View preview</span>
            </motion.button>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center gap-2">
          {additionalCredentials.map((credential, index) => (
            <button
              key={credential.title}
              type="button"
              className={`certificate-reel-dot ${
                index === activeIndex ? 'certificate-reel-dot-active' : ''
              }`}
              aria-label={`Show ${credential.title}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </motion.article>

      <AnimatePresence>
        {selectedCredential && (
          <motion.div
            className="certificate-modal-backdrop"
            role="presentation"
            onClick={() => setSelectedCredential(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="certificate-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              onClick={(event) => event.stopPropagation()}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="certificate-modal-preview">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9CC9E3]">
                  Certificate Preview
                </p>
                <h3
                  id="certificate-modal-title"
                  className="mt-3 text-2xl font-extrabold text-white"
                >
                  {selectedCredential.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#C9DCE8]">
                  {selectedCredential.issuer}
                  {selectedCredential.date ? ` · ${selectedCredential.date}` : ''}
                </p>
                {selectedCredential.note && (
                  <p className="mt-4 text-sm leading-6 text-white/85">{selectedCredential.note}</p>
                )}
                {selectedCredential.href && selectedCredential.href !== '#' ? (
                  <a
                    href={selectedCredential.href}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring mt-6 inline-flex min-h-11 items-center rounded-md bg-white px-4 text-sm font-extrabold text-navy transition hover:bg-[#EAF2F7]"
                  >
                    Open certificate
                  </a>
                ) : (
                  <div className="certificate-coming-soon mt-6">
                    <p className="text-sm font-extrabold text-white">
                      Certificate preview coming soon
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#C9DCE8]">
                      This credential is listed here now, and the verified certificate file or
                      public link can be attached later.
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="certificate-modal-close focus-ring"
                onClick={() => setSelectedCredential(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="section-shell scroll-mt-20">
      <motion.div
        variants={fadeUp}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="section-label">Education & Credentials</p>
        <h2 className="section-title">Where the technical and business thinking come from</h2>
      </motion.div>

      <motion.div
        className="mt-10 grid gap-5 lg:grid-cols-3"
        variants={stagger}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {education.map((item, index) => (
          <EducationCard key={item.school} item={item} featured={index === 0} />
        ))}
        <CertificationCard />
      </motion.div>

      <motion.div
        className="mt-12 grid grid-cols-1 overflow-hidden rounded-md border border-line md:grid-cols-3"
        variants={stagger}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {capabilities.map((capability, index) => (
          <motion.div
            key={capability.title}
            variants={fadeUp}
            className={`bg-[#F8FAFC] p-7 ${
              index < 2 ? 'border-b border-line md:border-b-0 md:border-r' : ''
            }`}
          >
            <CapabilityIcon name={capability.icon} />
            <h3 className="mt-3 text-base font-bold text-ink">{capability.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{capability.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Education;
