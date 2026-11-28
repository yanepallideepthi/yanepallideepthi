import { useState } from 'react';
import { EDUCATION, EXPERIENCE_ROLES } from '../data/portfolioData';

export default function ExperienceSection() {
  const [activeRoleId, setActiveRoleId] = useState<string>(EXPERIENCE_ROLES[0].id);
  const [viewMode, setViewMode] = useState<'themes' | 'all'>('themes');

  const activeRole =
    EXPERIENCE_ROLES.find((role) => role.id === activeRoleId) ?? EXPERIENCE_ROLES[0];

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-[#09080F] border-t border-[#1D192E]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Spine: Career Switcher + Education Foundation */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#A78BFA] mb-2.5">
                02. Experience &amp; Education
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#F6F4FC]">
                Career chronology.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#A49EC0]">
                Select a role to review thematic outcomes or inspect the complete verified
                program record.
              </p>

              {/* Role Selector Buttons */}
              <div className="mt-6 space-y-2.5">
                {EXPERIENCE_ROLES.map((role) => {
                  const isSelected = role.id === activeRole.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setActiveRoleId(role.id)}
                      aria-pressed={isSelected}
                      className={`w-full text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                        isSelected
                          ? 'bg-[#141122] border-[#8B5CF6]/70'
                          : 'bg-[#0E0C17] border-[#221D36] hover:border-[#362E54]'
                      }`}
                    >
                      <p className="font-mono tabular-nums text-xs text-[#948EAD]">
                        {role.period}
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-[#F6F4FC]">
                        {role.company}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#C4B5FD]">
                        {role.title} · {role.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Education Ledger integrated cleanly into the spine */}
            <div className="pt-8 border-t border-[#1E1A30]">
              <h3 className="font-display text-lg font-semibold text-[#F6F4FC]">
                Education
              </h3>
              <div className="mt-4 divide-y divide-[#1C182D]">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-[#F6F4FC]">{edu.degree}</p>
                    <p className="mt-0.5 text-xs font-medium text-[#C4B5FD]">
                      {edu.institution}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#948EAD]">
                      <span>{edu.location}</span>
                      {edu.detail && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums text-[#E5E0F5] font-medium">
                            {edu.detail}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 8 Columns: Active Role Executive Narrative */}
          <div className="lg:col-span-8 bg-[#110E1C] border border-[#241F3A] rounded-xl p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#211C34]">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#948EAD]">
                  <span className="font-semibold text-[#C4B5FD]">{activeRole.company}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeRole.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeRole.location}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F6F4FC]">
                  {activeRole.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#AEA8C4]">
                  {activeRole.subtitle}
                </p>
              </div>

              {/* View Format Toggle */}
              <div
                role="tablist"
                aria-label="Experience detail format"
                className="inline-flex items-center gap-1 p-1 bg-[#09080F] border border-[#221D36] rounded-lg self-start shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'themes'}
                  onClick={() => setViewMode('themes')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'themes'
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-[#A49EC0] hover:text-[#F6F4FC]'
                  }`}
                >
                  By Pillar
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'all'}
                  onClick={() => setViewMode('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'all'
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-[#A49EC0] hover:text-[#F6F4FC]'
                  }`}
                >
                  Full Record
                </button>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-[#C2BDD4]">
              {activeRole.summary}
            </p>

            {/* Role Highlights Strip */}
            <div className="mt-7 py-5 border-t border-b border-[#211C34] grid grid-cols-2 sm:grid-cols-4 gap-6">
              {activeRole.highlights.map((item) => (
                <div key={item.caption}>
                  <p className="font-mono tabular-nums text-xl font-medium text-[#A78BFA]">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs text-[#A49EC0]">{item.caption}</p>
                </div>
              ))}
            </div>

            {/* Achievements Content */}
            {viewMode === 'themes' ? (
              <div className="mt-8 space-y-8">
                {activeRole.themes.map((theme, idx) => (
                  <div
                    key={theme.heading}
                    className={idx > 0 ? 'pt-7 border-t border-[#211C34]' : ''}
                  >
                    <h4 className="font-display text-base font-semibold text-[#F6F4FC] mb-3.5">
                      0{idx + 1}. {theme.heading}
                    </h4>
                    <ul className="space-y-3">
                      {theme.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-6 text-[#C2BDD4]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-7">
                <p className="text-xs text-[#948EAD] mb-4">
                  Complete verified accomplishments ({activeRole.allBullets.length} items)
                </p>
                <ul className="space-y-3">
                  {activeRole.allBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-6 text-[#C2BDD4]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
