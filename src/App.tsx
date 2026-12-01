import { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { ArrowDownRight, Check, Copy } from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudy,
  Discipline,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PROFILE_INFO,
  SKILLS_LIST,
  STUDIO_MEDIA,
} from './data/portfolio';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { InquiryModal } from './components/InquiryModal';
import { ProjectShowcase } from './components/ProjectShowcase';

const MARQUEE_ITEMS = [
  'android pos system',
  'barber pos application',
  'coca-cola nepal mobile',
  'travel & tour booking',
  'wordpress & elementor',
  'dibtech business solutions',
];

const HERO_CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const HERO_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function App() {
  const [selectedStudyId, setSelectedStudyId] = useState<string | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryDiscipline, setInquiryDiscipline] = useState<
    Discipline | 'Full Studio Retainer'
  >('UI/UX');
  const [inquiryReference, setInquiryReference] = useState<string | undefined>(
    undefined
  );
  const [copiedFooterEmail, setCopiedFooterEmail] = useState(false);

  const selectedStudy: CaseStudy | null = useMemo(() => {
    if (!selectedStudyId) return null;
    return CASE_STUDIES.find((study) => study.id === selectedStudyId) ?? null;
  }, [selectedStudyId]);

  const handleOpenDrawer = (studyId: string) => {
    setSelectedStudyId(studyId);
  };

  const handleStepStudy = (direction: 'prev' | 'next') => {
    if (!selectedStudyId) return;
    const currentIndex = CASE_STUDIES.findIndex(
      (item) => item.id === selectedStudyId
    );
    if (currentIndex === -1) {
      setSelectedStudyId(CASE_STUDIES[0]?.id ?? null);
      return;
    }
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % CASE_STUDIES.length
        : (currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
    setSelectedStudyId(CASE_STUDIES[nextIndex].id);
  };

  const handleOpenInquiry = (
    discipline: Discipline | 'Full Studio Retainer' = 'UI/UX',
    reference?: string
  ) => {
    setInquiryDiscipline(discipline);
    setInquiryReference(reference);
    setSelectedStudyId(null);
    setInquiryOpen(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedFooterEmail(true);
      setTimeout(() => setCopiedFooterEmail(false), 2000);
    } catch {
      setCopiedFooterEmail(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#070709] text-[#F4F4F5]">
      <Header onOpenInquiry={() => handleOpenInquiry('UI/UX')} />

      <main>
        {/* 1. Split-Screen Editorial Hero */}
        <section className="mx-auto max-w-[1360px] px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20">
          <MotionConfig reducedMotion="user">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Typographic Anchor */}
              <motion.div
                variants={HERO_CONTAINER_VARIANTS}
                initial="hidden"
                animate="visible"
                className="flex flex-col justify-between lg:col-span-7 py-2"
              >
                <div>
                  <motion.h1
                    variants={HERO_ITEM_VARIANTS}
                    className="mt-5 font-display font-semibold tracking-tight text-[#F4F4F5] text-balance"
                    style={{
                      fontSize: 'clamp(2.35rem, 4.4vw, 3.95rem)',
                      lineHeight: 1.06,
                    }}
                  >
                    <span className="mb-3 block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F2B705]">
                      WHAT I DO
                    </span>
                    UI/UX &amp;
                    <br />
                    Graphic Design
                  </motion.h1>

                  <motion.p
                    variants={HERO_ITEM_VARIANTS}
                    className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] md:text-lg"
                  >
                    I&apos;m Ragim Maskey, a Kathmandu-based UI/UX and Graphic Designer with 5+ years of experience creating intuitive interfaces, functional digital products, and impactful visual identities.
                  </motion.p>

                  <motion.div
                    variants={HERO_ITEM_VARIANTS}
                    className="mt-9 flex flex-wrap items-center gap-5"
                  >
                    <a
                      href="#showcase"
                      className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#F2B705] px-6 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709]"
                    >
                      <span>Explore Selected Works</span>
                      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </motion.div>
                </div>

                {/* Quiet Editorial Footnote inside Hero Left */}
                <motion.div
                  variants={HERO_ITEM_VARIANTS}
                  className="mt-12 border-t border-[#242429] pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A1A1AA]"
                >
                  <span>UI/UX &amp; Graphic Designer · Dibtech Business Solutions</span>
                  <span className="font-mono tabular-nums text-[#F4F4F5]">
                    {PROFILE_INFO.email}
                  </span>
                </motion.div>
              </motion.div>

              {/* Right Studio Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-5"
              >
                <div className="relative h-full min-h-[420px] overflow-hidden rounded-2xl border border-[#242429] bg-[#121216] lg:min-h-[560px]">
                  <ResilientImage
                    src={STUDIO_MEDIA.heroPortrait}
                    alt="Portrait of Ragim Maskey, UI/UX and graphic designer"
                    fallbackTitle="Ragim Maskey · UI/UX & Graphic Designer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070709]/95 via-[#070709]/45 to-transparent p-6">
                    <div className="text-xs font-medium text-[#F2B705]">
                      Ragim Maskey · Kathmandu, Nepal
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </MotionConfig>
        </section>

        {/* 2. Subtle Editorial Ribbon Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#242429] bg-[#0D0D10] py-3.5"
        >
          <div className="animate-editorial-marquee items-center gap-8 text-xs font-medium tracking-wide text-[#A1A1AA]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (phrase, idx) => (
                <span key={`${phrase}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                  <span>{phrase}</span>
                  <span className="text-[#F2B705]">·</span>
                </span>
              )
            )}
          </div>
        </div>

        {/* 2. About, Experience, Education & Design Stack (2 Balanced Rows) */}
        <section
          id="about"
          className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-24"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium text-[#F2B705]">
              Resume &amp; Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl text-balance">
              Experience across product design, branding, and motion.
            </h2>
          </div>

          {/* Row 1: Illustrated Profile + Core Design Stack */}
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl border border-[#242429] bg-[#121216] p-6 md:p-8 lg:col-span-5">
              <div className="flex items-center gap-5">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#242429] bg-[#1A1A20]">
                  <ResilientImage
                    src={STUDIO_MEDIA.avatarIllustrated}
                    alt="Illustrated avatar of Ragim Maskey"
                    fallbackTitle="Ragim Maskey"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#F2B705]">
                    {PROFILE_INFO.availability}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F4F4F5]">
                    {PROFILE_INFO.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {PROFILE_INFO.role}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#242429] pt-6 text-xs">
                <div>
                  <div className="text-[#A1A1AA]">Location</div>
                  <div className="mt-1 font-medium text-[#F4F4F5]">
                    {PROFILE_INFO.address}
                  </div>
                </div>
                <div>
                  <div className="text-[#A1A1AA]">Phone</div>
                  <div className="mt-1 font-mono tabular-nums font-medium text-[#F4F4F5]">
                    {PROFILE_INFO.phone}
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="text-[#A1A1AA]">Email</div>
                  <div className="mt-1 font-mono text-[#F4F4F5]">
                    {PROFILE_INFO.email}
                  </div>
                </div>
              </div>
            </div>

            {/* Design Tools & Proficiencies */}
            <div className="rounded-2xl border border-[#242429] bg-[#0D0D10] p-6 md:p-8 lg:col-span-7">
              <p className="text-xs font-medium text-[#F2B705]">
                Tools &amp; Technologies
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F4F4F5]">
                Core Design Stack
              </h3>

              <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {SKILLS_LIST.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F4F4F5]">
                        {skill.name}
                      </span>
                      <span className="font-mono tabular-nums text-[#A1A1AA]">
                        {skill.pct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1C1C22]">
                      <div
                        className="h-full rounded-full bg-[#F2B705]"
                        style={{ width: `${skill.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Work Experience & Education (Side-by-Side) */}
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
            {/* Experience List */}
            <div>
              <h3 className="text-sm font-semibold text-[#F4F4F5]">
                Work Experience
              </h3>
              <div className="mt-4 divide-y divide-[#242429] border-y border-[#242429]">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div
                    key={`${item.org}-${item.year}`}
                    className="py-5"
                  >
                    <div className="font-mono text-xs tabular-nums text-[#F2B705]">
                      {item.year}
                    </div>
                    <div className="mt-1.5 text-base font-semibold text-[#F4F4F5]">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[#A1A1AA]">
                      {item.org}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education List */}
            <div>
              <h3 className="text-sm font-semibold text-[#F4F4F5]">
                Education
              </h3>
              <div className="mt-4 divide-y divide-[#242429] border-y border-[#242429]">
                {EDUCATION_TIMELINE.map((edu) => (
                  <div
                    key={`${edu.org}-${edu.year}`}
                    className="py-5"
                  >
                    <div className="font-mono text-xs tabular-nums text-[#F2B705]">
                      {edu.year}
                    </div>
                    <div className="mt-1.5 text-base font-semibold text-[#F4F4F5]">
                      {edu.title}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[#A1A1AA]">
                      {edu.org}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {edu.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Project Showcase & Visual Archive */}
        <ProjectShowcase onOpenCaseStudy={handleOpenDrawer} />
      </main>

      {/* 7. Contact & Editorial Footer */}
      <footer
        id="contact"
        className="border-t border-[#242429] bg-[#0D0D10]"
      >
        <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-10 md:py-20">
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="mx-auto max-w-2xl">
              <p className="text-xs font-medium text-[#F2B705]">
                Available for Freelance &amp; Full-Time
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl text-balance">
                Have a project in mind? Let&apos;s build something great together.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] md:text-base">
                Send a message with your product or brand goals, or reach me directly in Kathmandu at <span className="font-mono tabular-nums text-[#F4F4F5]">{PROFILE_INFO.phone}</span> — I reply within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleOpenInquiry('UI/UX')}
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F2B705] px-6 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
              >
                Hire Me
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-[#242429] bg-[#121216] px-4 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#3F3F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
              >
                {copiedFooterEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
                    <span className="text-[#F2B705]">Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                    <span>{PROFILE_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-[#242429] pt-8 text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
            <div>
              © 2026 {PROFILE_INFO.name} <span aria-hidden="true">·</span> {PROFILE_INFO.address} <span aria-hidden="true">·</span> All rights reserved.
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#F4F4F5] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#F4F4F5] transition-colors"
              >
                Dribbble
              </a>
              <a
                href={`tel:${PROFILE_INFO.phone}`}
                className="font-mono tabular-nums hover:text-[#F4F4F5] transition-colors"
              >
                {PROFILE_INFO.phone}
              </a>
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="hover:text-[#F2B705] transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Case Study Drawer */}
      <CaseStudyDrawer
        study={selectedStudy}
        totalCount={CASE_STUDIES.length}
        onClose={() => setSelectedStudyId(null)}
        onSelectPrevious={() => handleStepStudy('prev')}
        onSelectNext={() => handleStepStudy('next')}
        onStartSimilarProject={(discipline, projectTitle) =>
          handleOpenInquiry(discipline, projectTitle)
        }
      />

      {/* Interactive Project Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryOpen}
        initialDiscipline={inquiryDiscipline}
        referenceProject={inquiryReference}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
