import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { CaseStudy, Discipline } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  totalCount: number;
  onClose: () => void;
  onSelectPrevious: () => void;
  onSelectNext: () => void;
  onStartSimilarProject: (discipline: Discipline, projectTitle: string) => void;
}

type DrawerTab = 'overview' | 'system' | 'outcomes';

export function CaseStudyDrawer({
  study,
  totalCount,
  onClose,
  onSelectPrevious,
  onSelectNext,
  onStartSimilarProject,
}: CaseStudyDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('overview');
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);

  useEffect(() => {
    setActiveTab('overview');
    setActiveFrameIndex(0);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onSelectPrevious();
      } else if (event.key === 'ArrowRight') {
        onSelectNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose, onSelectPrevious, onSelectNext]);

  if (!study) return null;

  const gallery = study.gallery.length > 0
    ? study.gallery
    : [{ src: study.coverImage, alt: study.imageAlt, caption: study.title }];
  const currentFrame = gallery[activeFrameIndex] ?? gallery[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study drawer"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-200 cursor-pointer"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[#242429] bg-[#0D0D10] text-[#F4F4F5] shadow-2xl">
        {/* Sticky Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#242429] bg-[#0D0D10]/95 px-6 py-4 md:px-8">
          <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
            <span className="font-mono tabular-nums text-[#F2B705]">
              {study.index} / {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[200px] sm:max-w-none">{study.client}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#242429] bg-[#121216] px-3.5 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#3F3F46] hover:bg-[#1A1A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
          >
            <span>Close</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8 md:px-8">
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
            <span className="font-medium text-[#F2B705]">
              {study.disciplines.join(' & ')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{study.role}</span>
            <span aria-hidden="true">·</span>
            <span>{study.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{study.year}</span>
          </div>

          <h2
            id="case-study-drawer-title"
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl text-balance"
          >
            {study.title}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#A1A1AA]">
            {study.subtitle}
          </p>

          {/* Visual Showcase Frame + Multi-Frame Switcher */}
          <div className="mt-6 space-y-3">
            <div className="overflow-hidden rounded-xl border border-[#242429] bg-[#09090B]">
              <ResilientImage
                src={currentFrame.src}
                alt={currentFrame.alt}
                fallbackTitle={study.title}
                className="w-full aspect-[16/10] object-contain"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-2">
                  {gallery.map((item, idx) => {
                    const isCurrent = idx === activeFrameIndex;
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setActiveFrameIndex(idx)}
                        aria-label={`View frame ${idx + 1}: ${item.caption}`}
                        aria-pressed={isCurrent}
                        className={`h-12 w-20 overflow-hidden rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                          isCurrent
                            ? 'border-[#F2B705]'
                            : 'border-[#242429] opacity-65 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={item.src}
                          alt={item.alt}
                          fallbackTitle={item.caption}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Interactive Monograph Tabs */}
          <div
            role="tablist"
            aria-label="Case study sections"
            className="mt-8 inline-flex items-center gap-1 rounded-lg border border-[#242429] bg-[#070709] p-1"
          >
            {(
              [
                { id: 'overview', label: 'Overview & Challenge' },
                { id: 'system', label: 'Visual System & Craft' },
                { id: 'outcomes', label: 'Outcomes & Impact' },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer ${
                    isActive
                      ? 'bg-[#18181D] text-[#F2B705]'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div className="mt-6 space-y-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F5]">
                    Project Context
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {study.summary}
                  </p>
                </div>

                <div className="grid gap-6 border-t border-[#242429] pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold text-[#F4F4F5]">
                      The Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#F4F4F5]">
                      Studio Solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {study.solution}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'system' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F5]">
                    Design Direction & Craft Notes
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {study.craftNotes}
                  </p>
                </div>

                <div className="border-t border-[#242429] pt-6">
                  <h4 className="text-sm font-semibold text-[#F4F4F5]">
                    Typographic Pairing
                  </h4>
                  <p className="mt-2 font-mono text-xs text-[#F2B705]">
                    {study.typographyPair}
                  </p>
                </div>

                <div className="border-t border-[#242429] pt-6">
                  <h4 className="text-sm font-semibold text-[#F4F4F5]">
                    Color System Swatches
                  </h4>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {study.palette.map((swatch) => (
                      <div
                        key={swatch.hex}
                        className="rounded-lg border border-[#242429] bg-[#121216] p-3"
                      >
                        <div
                          className="h-8 w-full rounded border border-white/10"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="mt-2.5 text-xs font-medium text-[#F4F4F5]">
                          {swatch.name}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                          {swatch.hex}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#242429] pt-6">
                  <h4 className="text-sm font-semibold text-[#F4F4F5]">
                    Key Deliverables
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {study.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B705]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'outcomes' && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[#242429] bg-[#121216] p-4"
                    >
                      <div className="font-display text-2xl font-semibold tabular-nums text-[#F2B705]">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#F4F4F5]">
                        {metric.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        {metric.context}
                      </p>
                    </div>
                  ))}
                </div>

                {study.testimonial && (
                  <div className="rounded-xl border border-[#242429] bg-[#121216] p-6">
                    <p className="text-sm leading-relaxed text-[#F4F4F5]">
                      “{study.testimonial.quote}”
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="font-medium text-[#F4F4F5]">
                        {study.testimonial.author}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{study.testimonial.role}</span>
                    </div>
                  </div>
                )}

                {study.externalLink && (
                  <div className="pt-2">
                    <a
                      href={study.externalLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#F2B705] hover:text-[#FACC15] transition-colors"
                    >
                      <span>{study.externalLink.label}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#242429] bg-[#070709] px-6 py-4 md:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSelectPrevious}
              aria-label="Previous case study"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#242429] bg-[#121216] px-3.5 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#3F3F46] hover:bg-[#1A1A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={onSelectNext}
              aria-label="Next case study"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#242429] bg-[#121216] px-3.5 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#3F3F46] hover:bg-[#1A1A20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              onStartSimilarProject(study.primaryDiscipline, study.title)
            }
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#F2B705] px-4 text-xs font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] cursor-pointer"
          >
            Discuss a Similar Project
          </button>
        </div>
      </aside>
    </div>
  );
}
