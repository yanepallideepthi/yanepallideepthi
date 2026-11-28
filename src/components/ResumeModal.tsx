import { useEffect, useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { EDUCATION, EXPERIENCE_ROLES, PROFILE, SKILL_GROUPS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [tab, setTab] = useState<'pdf' | 'summary'>('pdf');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl h-[88vh] flex flex-col bg-[#0E0C17] border border-[#282240] rounded-xl overflow-hidden shadow-2xl"
      >
        {/* Top Controls Bar */}
        <div className="px-5 sm:px-6 py-4 bg-[#09080F] border-b border-[#221D36] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h3
              id="resume-modal-title"
              className="font-display text-base sm:text-lg font-semibold text-[#F6F4FC] whitespace-nowrap"
            >
              {PROFILE.firstName} {PROFILE.lastName} — Resume
            </h3>

            <div className="inline-flex items-center gap-1 p-1 bg-[#12101D] border border-[#241F3A] rounded-md">
              <button
                type="button"
                onClick={() => setTab('pdf')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === 'pdf'
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-[#A49EC0] hover:text-[#F6F4FC]'
                }`}
              >
                PDF Document
              </button>
              <button
                type="button"
                onClick={() => setTab('summary')}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === 'summary'
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-[#A49EC0] hover:text-[#F6F4FC]'
                }`}
              >
                Structured Text
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#D7D3E6] hover:text-[#F6F4FC] border border-[#2A2442] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span>Open PDF</span>
            </a>

            <a
              href={PROFILE.resumePdfUrl}
              download="Sathya_Deepthi_Yanepalli_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#2A2442] text-[#C2BDD4] hover:text-[#F6F4FC] hover:bg-[#141122] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto bg-[#09080F]">
          {tab === 'pdf' ? (
            <iframe
              src={PROFILE.resumePdfUrl}
              title="Sathya Deepthi Yanepalli Resume PDF"
              className="w-full h-full border-0 bg-white"
            />
          ) : (
            <div className="max-w-3xl mx-auto p-6 sm:p-10 space-y-8 text-sm text-[#C2BDD4]">
              <div className="pb-5 border-b border-[#221D36]">
                <h4 className="font-display text-2xl font-semibold text-[#F6F4FC]">
                  {PROFILE.firstName} {PROFILE.lastName}
                </h4>
                <p className="mt-1.5 text-xs text-[#948EAD]">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                </p>
                <p className="mt-4 leading-relaxed text-[#C2BDD4]">{PROFILE.summary}</p>
              </div>

              <div className="space-y-6">
                <h5 className="font-display text-base font-semibold text-[#C4B5FD]">
                  Experience
                </h5>
                {EXPERIENCE_ROLES.map((role) => (
                  <div key={role.id} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display font-semibold text-[#F6F4FC]">
                        {role.company} — {role.title} ({role.subtitle})
                      </p>
                      <span className="font-mono tabular-nums text-xs text-[#948EAD]">
                        {role.period}
                      </span>
                    </div>
                    <ul className="space-y-2 list-disc pl-5 text-[#C2BDD4]">
                      {role.allBullets.map((bullet) => (
                        <li key={bullet} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-[#221D36] space-y-3">
                <h5 className="font-display text-base font-semibold text-[#C4B5FD]">
                  Education
                </h5>
                {EDUCATION.map((edu) => (
                  <p key={edu.institution} className="text-[#C2BDD4]">
                    <span className="font-semibold text-[#F6F4FC]">{edu.institution}</span>,{' '}
                    {edu.location} — {edu.degree}
                    {edu.detail ? ` (${edu.detail})` : ''}
                  </p>
                ))}
              </div>

              <div className="pt-5 border-t border-[#221D36] space-y-2.5">
                <h5 className="font-display text-base font-semibold text-[#C4B5FD]">
                  Skills
                </h5>
                {SKILL_GROUPS.map((group) => (
                  <p key={group.id} className="leading-relaxed text-[#C2BDD4]">
                    <span className="font-semibold text-[#F6F4FC]">{group.title}:</span>{' '}
                    {group.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
