import { type FormEvent, useState } from 'react';
import { Check, Copy, Download, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Technical Program Management Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${topic} — ${name || 'Portfolio Inquiry'}`
  )}&body=${encodeURIComponent(
    `Hi Sathya,\n\n${message}\n\nBest regards,\n${name}\n${email}`
  )}`;

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#09080F] border-t border-[#1D192E]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Details & Resume Downloads */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#A78BFA] mb-2.5">
              04. Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F6F4FC] leading-tight">
              Let&apos;s discuss your next AI or platform initiative.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#AEA8C4]">
              Open to Technical Program Manager and Product Manager Technical opportunities
              in AI infrastructure, cloud platforms, and enterprise supply chain systems.
            </p>

            {/* Direct Contact Ledger */}
            <div className="mt-8 divide-y divide-[#1E1A30] border-t border-b border-[#1E1A30]">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-[#F6F4FC] hover:text-[#C4B5FD] transition-colors truncate"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 px-2 rounded"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <a
                  href={PROFILE.phoneHref}
                  className="font-mono tabular-nums text-sm font-medium text-[#F6F4FC] hover:text-[#C4B5FD] transition-colors"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <div className="py-4 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <span className="text-sm text-[#C2BDD4]">{PROFILE.location}</span>
              </div>

              <div className="py-4 flex items-center gap-3">
                <Linkedin className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#F6F4FC] hover:text-[#C4B5FD] transition-colors"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>

            {/* Resume Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePdfUrl}
                download="Sathya_Deepthi_Yanepalli_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F6F4FC] bg-[#12101D] hover:bg-[#191629] border border-[#2A2442] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Preview Online</span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean Inquiry Brief Form */}
          <div className="lg:col-span-7 bg-[#110E1C] border border-[#241F3A] rounded-xl p-6 sm:p-9">
            {submitted ? (
              <div className="py-4">
                <p className="text-xs font-semibold tracking-wide text-[#A78BFA]">
                  Message Ready
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F6F4FC]">
                  Thanks for reaching out, {name}.
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#AEA8C4]">
                  Your note has been prepared for{' '}
                  <span className="text-[#F6F4FC] font-semibold">{PROFILE.email}</span>.
                  Open your email client below with everything pre-filled, or draft another
                  message.
                </p>

                <div className="mt-6 p-4 rounded-lg bg-[#09080F] border border-[#241F3A] text-sm text-[#C2BDD4] space-y-1.5">
                  <p>
                    <span className="text-[#8A84A3]">Topic:</span> {topic}
                  </p>
                  <p>
                    <span className="text-[#8A84A3]">From:</span> {name} ({email})
                  </p>
                  <p className="pt-2 text-[#F6F4FC] whitespace-pre-line">{message}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-[#CFCADF] hover:text-[#F6F4FC] border border-[#2A2442] rounded-md transition-colors cursor-pointer"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h3 className="font-display text-xl font-semibold text-[#F6F4FC]">
                  Send a Direct Note
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#C2BDD4] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 text-sm text-[#F6F4FC] placeholder:text-[#6B6585] bg-[#09080F] border border-[#282240] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#C2BDD4] mb-2"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 text-sm text-[#F6F4FC] placeholder:text-[#6B6585] bg-[#09080F] border border-[#282240] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#C2BDD4] mb-2"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-[#F6F4FC] bg-[#09080F] border border-[#282240] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  >
                    <option value="Technical Program Management Role">
                      Technical Program Management Role
                    </option>
                    <option value="Product Manager Technical Role">
                      Product Manager Technical Role
                    </option>
                    <option value="AI Infrastructure Advisory / Collaboration">
                      AI Infrastructure Advisory / Collaboration
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#C2BDD4] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role scope, team context, or timeline..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#F6F4FC] placeholder:text-[#6B6585] bg-[#09080F] border border-[#282240] rounded-md focus:outline-none focus:border-[#8B5CF6] transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                    {error}
                  </p>
                )}

                <div className="pt-1 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Prepare Message</span>
                  </button>
                  <span className="text-xs text-[#8A84A3] hidden sm:inline">
                    Responds via {PROFILE.email}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
