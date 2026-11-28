import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Check, FileText, Linkedin, Mail, Phone } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="bg-[#09080F] pt-10 md:pt-16 pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Asymmetric Executive Editorial Split (7 / 5 columns, equal stretched height on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Simple Crisp Title, Role & Direct Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              {/* Quiet unboxed location & domain kicker */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A78BFA]">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="text-[#463E66]">
                  /
                </span>
                <span className="text-[#9E98B8]">AI Infrastructure &amp; Supply Chain</span>
              </div>

              {/* Simple, Clean, Authoritative Title */}
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[#F6F4FC]">
                {PROFILE.firstName} {PROFILE.lastName}
              </h1>

              {/* Concise Role Line */}
              <p className="mt-3 text-lg sm:text-xl font-medium text-[#C4B5FD]">
                Technical Program Manager &amp; Product Owner
              </p>

              {/* Executive Summary */}
              <p className="mt-6 text-base sm:text-[16.5px] leading-[1.7] text-[#B9B4CC] max-w-2xl">
                {PROFILE.summary}
              </p>

              {/* Primary + Secondary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09080F]"
                >
                  <span>Explore Program Dossiers</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F6F4FC] bg-[#12101D] hover:bg-[#191629] border border-[#2A2442] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <FileText className="w-4 h-4 text-[#A78BFA]" />
                  <span>Preview Resume PDF</span>
                </button>
              </div>
            </div>

            {/* Direct Contact Links */}
            <div className="mt-10 pt-6 border-t border-[#1E1A30] flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#A49EC0]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 hover:text-[#F6F4FC] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#A78BFA]" />
                ) : (
                  <Mail className="w-3.5 h-3.5 text-[#A78BFA]" />
                )}
                <span>{copiedEmail ? 'Email Copied' : PROFILE.email}</span>
              </button>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 hover:text-[#F6F4FC] transition-colors font-mono tabular-nums whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>{PROFILE.phone}</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#F6F4FC] transition-colors whitespace-nowrap"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Matching Obsidian-Violet Studio Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[380px] sm:min-h-[440px] lg:min-h-0 rounded-xl overflow-hidden bg-[#110E1B] border border-[#282240]">
              {!imgError ? (
                <img
                  src={PROFILE.photoUrl}
                  alt={`${PROFILE.firstName} ${PROFILE.lastName} portrait`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-[50%_15%]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#12101D]">
                  <span className="font-display text-4xl font-semibold text-[#A78BFA]">SY</span>
                  <span className="mt-2 text-sm text-[#B0AAC6]">
                    {PROFILE.firstName} {PROFILE.lastName}
                  </span>
                </div>
              )}

              {/* Subtle bottom scrim for clean credential caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09080F]/90 via-[#09080F]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-[#F6F4FC]">
                <p className="font-display text-base font-medium leading-tight">
                  Skyline Infrastructure
                </p>
                <p className="mt-1 text-xs text-[#C7C1DB]">
                  Technical Program Manager (AI Infrastructure) · M.S. Computer Science
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Ledger Below Hero Split */}
        <div className="mt-14 pt-9 border-t border-[#221D36]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#1E1A30]">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`${
                  idx === 0
                    ? 'lg:pr-7'
                    : idx === HERO_METRICS.length - 1
                      ? 'lg:pl-7'
                      : 'lg:px-7'
                }`}
              >
                <p className="font-mono tabular-nums text-2xl sm:text-[1.75rem] font-medium text-[#A78BFA] tracking-tight">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#F6F4FC]">{metric.label}</p>
                <p className="mt-1 text-xs leading-5 text-[#948EAD]">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
