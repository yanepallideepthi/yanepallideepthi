import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PROGRAM_CASE_STUDIES,
  type ProgramCategory,
} from '../data/portfolioData';

const CATEGORIES: ProgramCategory[] = [
  'All',
  'AI Infrastructure',
  'Governance & Reliability',
  'Supply Chain & DMS',
];

export default function ProgramsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProgramCategory>('All');
  const [activeId, setActiveId] = useState<string>(PROGRAM_CASE_STUDIES[0].id);

  const filteredStudies =
    selectedCategory === 'All'
      ? PROGRAM_CASE_STUDIES
      : PROGRAM_CASE_STUDIES.filter((study) => study.category === selectedCategory);

  useEffect(() => {
    if (!filteredStudies.some((s) => s.id === activeId) && filteredStudies.length > 0) {
      setActiveId(filteredStudies[0].id);
    }
  }, [filteredStudies, activeId]);

  const activeStudy =
    filteredStudies.find((s) => s.id === activeId) ?? filteredStudies[0];

  return (
    <section
      id="programs"
      className="py-20 md:py-28 bg-[#0E0C17] border-t border-[#1D192E]"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#A78BFA] mb-2.5">
              01. Program Dossiers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F6F4FC]">
              Selected launches and measurable systems impact.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter programs by domain"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#09080F] border border-[#241F3A] rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-[#AEA8C4] hover:text-[#F6F4FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Master-Detail Executive Dossier Workspace */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Columns: Numbered Clickable Index */}
          <div className="lg:col-span-5 divide-y divide-[#1E1A30] border-t border-b border-[#1E1A30]">
            {filteredStudies.map((study, index) => {
              const isSelected = activeStudy?.id === study.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveId(study.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left py-5 px-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    isSelected
                      ? 'bg-[#161226]'
                      : 'bg-transparent hover:bg-[#131021]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-mono tabular-nums text-xs shrink-0 ${
                          isSelected ? 'text-[#A78BFA] font-medium' : 'text-[#787294]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`font-display text-base font-semibold leading-snug ${
                          isSelected ? 'text-[#F6F4FC]' : 'text-[#CEC9DF]'
                        }`}
                      >
                        {study.title}
                      </span>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isSelected
                          ? 'text-[#A78BFA] translate-x-0.5'
                          : 'text-[#5C5675]'
                      }`}
                    />
                  </div>

                  <div className="mt-2 pl-7 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#948EAD]">
                      {study.organization} · {study.category}
                    </span>
                    <span className="font-mono tabular-nums font-medium text-[#C4B5FD]">
                      {study.headlineMetric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Active Program Executive Brief */}
          {activeStudy && (
            <article className="lg:col-span-7 bg-[#141122] border border-[#282240] rounded-xl p-7 sm:p-9">
              {/* Quiet Unboxed Header Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#948EAD]">
                <span className="font-medium text-[#C4B5FD]">
                  {activeStudy.organization}
                  <span aria-hidden="true" className="mx-1.5 text-[#463E66]">
                    /
                  </span>
                  {activeStudy.category}
                </span>
                <span className="font-mono tabular-nums">{activeStudy.period}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#F6F4FC] leading-snug">
                {activeStudy.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#C2BDD4]">
                {activeStudy.summary}
              </p>

              {/* 3-Column Quantified Outcomes Ledger */}
              <div className="mt-7 py-6 border-t border-b border-[#241F3A] grid grid-cols-1 sm:grid-cols-3 gap-6">
                {activeStudy.outcomes.map((outcome) => (
                  <div key={outcome.description}>
                    <p className="font-mono tabular-nums text-xl sm:text-2xl font-medium text-[#A78BFA]">
                      {outcome.value}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#A49EC0]">
                      {outcome.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Challenge */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-[#F6F4FC]">
                  Problem Statement
                </h4>
                <p className="mt-2 text-sm leading-6 text-[#C2BDD4]">
                  {activeStudy.challenge}
                </p>
              </div>

              {/* Execution Steps */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-[#F6F4FC]">
                  Program Execution &amp; Architecture
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeStudy.execution.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-6 text-[#C2BDD4]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shrink-0"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Unboxed Metadata Footer */}
              <div className="mt-7 pt-5 border-t border-[#241F3A] grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                <div>
                  <p className="font-semibold text-[#F6F4FC]">Partner Teams</p>
                  <p className="mt-1 text-[#A49EC0] leading-5">
                    {activeStudy.stakeholders.join(' · ')}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#F6F4FC]">Systems &amp; Tooling</p>
                  <p className="mt-1 text-[#A49EC0] leading-5">
                    {activeStudy.tools.join(' · ')}
                  </p>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
