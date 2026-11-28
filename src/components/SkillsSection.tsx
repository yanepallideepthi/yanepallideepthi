import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsSection() {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();

  const filteredGroups = SKILL_GROUPS.map((group) => {
    if (!normalized) return group;
    const titleMatches =
      group.title.toLowerCase().includes(normalized) ||
      group.focus.toLowerCase().includes(normalized);
    if (titleMatches) return group;
    return {
      ...group,
      items: group.items.filter((item) => item.toLowerCase().includes(normalized)),
    };
  }).filter((group) => group.items.length > 0);

  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-[#0E0C17] border-t border-[#1D192E]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#A78BFA] mb-2.5">
              03. Capabilities &amp; Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F6F4FC]">
              Program governance, AI systems &amp; technical tooling.
            </h2>
          </div>

          {/* Search Filter */}
          <div className="relative w-full md:w-72">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#7D7799] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. FinOps, SQL)"
              aria-label="Filter skills and tools"
              className="w-full pl-10 pr-9 py-2.5 text-sm text-[#F6F4FC] placeholder:text-[#736D8E] bg-[#09080F] border border-[#282240] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear skill filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#948EAD] hover:text-[#F6F4FC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Architectural Specification Ledger */}
        {filteredGroups.length === 0 ? (
          <div className="mt-10 py-14 text-center border border-[#241F3A] rounded-xl bg-[#09080F]">
            <p className="text-sm text-[#AEA8C4]">
              No matching skills found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-10 border-t border-b border-[#241F3A] divide-y divide-[#1D192E]">
            {filteredGroups.map((group, idx) => (
              <div
                key={group.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono tabular-nums text-xs text-[#787294] shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F6F4FC]">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#948EAD]">{group.focus}</p>
                  </div>
                </div>

                <div className="md:col-span-8 md:pl-0 pl-8">
                  <p className="text-[15px] leading-7 text-[#CFCADF]">
                    {group.items.map((item, itemIdx) => (
                      <span key={item}>
                        <span
                          className={
                            normalized && item.toLowerCase().includes(normalized)
                              ? 'text-[#C4B5FD] font-semibold underline decoration-[#8B5CF6]/60 underline-offset-4'
                              : ''
                          }
                        >
                          {item}
                        </span>
                        {itemIdx < group.items.length - 1 && (
                          <span aria-hidden="true" className="mx-2.5 text-[#474066]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
