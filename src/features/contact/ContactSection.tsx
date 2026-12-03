import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { buildMailtoHref, isConfiguredEmail, isConfiguredUrl } from '@/lib/links';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState('');
  const [briefFeedback, setBriefFeedback] = useState<string | null>(null);

  const hasEmail = isConfiguredEmail(profile.contact.email);
  const hasPortfolioRepo = isConfiguredUrl(profile.contact.portfolioRepo.url);
  const hasGithub = isConfiguredUrl(profile.contact.github.url);
  const hasLinkedin = isConfiguredUrl(profile.contact.linkedin.url);
  const hasResume = isConfiguredUrl(profile.contact.resume.url);

  const displayEmail = hasEmail ? profile.contact.email! : profile.contact.emailPlaceholder;
  const githubHref = hasPortfolioRepo
    ? profile.contact.portfolioRepo.url!
    : hasGithub
      ? profile.contact.github.url!
      : null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(displayEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmitBrief = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formattedBody = [
      `Name: ${senderName || 'Not specified'}`,
      `Company / Context: ${senderOrg || 'Not specified'}`,
      '',
      message || 'Hello, I would like to connect regarding an engineering opportunity.',
    ].join('\n');

    if (hasEmail) {
      window.location.href = buildMailtoHref(
        profile.contact.email!,
        `Portfolio Inquiry from ${senderName || 'Visitor'}`,
        formattedBody,
      );
      setBriefFeedback('Opening your default email client with your prepared message.');
      return;
    }

    try {
      await navigator.clipboard.writeText(formattedBody);
      setBriefFeedback('Your structured brief has been copied to your clipboard.');
    } catch {
      setBriefFeedback('Please reach out via direct email or WhatsApp.');
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="bg-ivory py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          eyebrow="Contact & Collaboration"
          title="HAVE AN IDEA WORTH BUILDING?"
          description="I'm always interested in meaningful projects, challenging engineering problems and opportunities to create something valuable."
          theme="light"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <div className="space-y-5 lg:col-span-6">
            {/* Primary Email Block */}
            <div className="border border-ink/15 bg-white p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-electric uppercase">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Direct Email
              </span>

              <p className="mt-4 break-all font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {displayEmail}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {hasEmail && (
                  <Button
                    as="a"
                    href={buildMailtoHref(profile.contact.email!)}
                    variant="primary"
                    size="md"
                  >
                    Send Email
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex cursor-pointer items-center gap-2 border border-ink/20 bg-transparent px-4 py-2.5 font-mono text-xs tracking-wider text-ink uppercase transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Channels Grid (WhatsApp, LinkedIn, GitHub Public Source, Resume) */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* WhatsApp */}
              <a
                href={profile.contact.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-ink/15 bg-white p-5 transition-colors hover:border-electric"
              >
                <div className="flex items-center justify-between text-ink">
                  <MessageCircle className="h-5 w-5 text-electric" aria-hidden="true" />
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-5">
                  <p className="font-display text-base font-semibold text-ink">WhatsApp</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {profile.contact.whatsapp.displayNumber}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              {hasLinkedin && (
                <a
                  href={profile.contact.linkedin.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-ink/15 bg-white p-5 transition-colors hover:border-electric"
                >
                  <div className="flex items-center justify-between text-ink">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-ink">LinkedIn</p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      Connect professionally
                    </p>
                  </div>
                </a>
              )}

              {/* GitHub Public Portfolio Source */}
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-ink/15 bg-white p-5 transition-colors hover:border-electric"
                >
                  <div className="flex items-center justify-between text-ink">
                    <Github className="h-5 w-5" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-ink">
                      GitHub · Public Repo
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      Review this portfolio&apos;s code
                    </p>
                  </div>
                </a>
              )}

              {/* Resume Download or Request */}
              {hasResume ? (
                <a
                  href={profile.contact.resume.url!}
                  download
                  className="group flex flex-col justify-between border border-ink/15 bg-ink p-5 text-ivory transition-colors hover:border-electric hover:bg-electric"
                >
                  <div className="flex items-center justify-between">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold">Resume PDF</p>
                    <p className="mt-0.5 font-mono text-[11px] text-ivory/80">Download CV</p>
                  </div>
                </a>
              ) : (
                <a
                  href={buildMailtoHref(
                    displayEmail,
                    'Resume / CV Request — ASTRON XOM',
                    'Hello Astron,\n\nI would like to request your latest Resume / CV.\n',
                  )}
                  className="group flex flex-col justify-between border border-ink/15 bg-ink p-5 text-ivory transition-colors hover:border-electric hover:bg-electric"
                >
                  <div className="flex items-center justify-between">
                    <FileText
                      className="h-5 w-5 text-lime group-hover:text-white"
                      aria-hidden="true"
                    />
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold">Resume / CV</p>
                    <p className="mt-0.5 font-mono text-[11px] text-ivory/80">
                      Request latest PDF via email
                    </p>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Right Quick Inquiry Brief Builder */}
          <div className="border border-ink/15 bg-white p-6 sm:p-8 lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.14em] text-electric uppercase">
              Start a Conversation
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
              Share a role, project, or collaboration idea
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Compose a quick note below. It prepares a structured email directly in your client
              without storing your data on third-party servers.
            </p>

            <form onSubmit={(e) => void handleSubmitBrief(e)} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.12em] text-ink uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    placeholder="Alex Kato"
                    className="mt-1.5 w-full border border-ink/20 bg-ivory/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block font-mono text-[11px] tracking-[0.12em] text-ink uppercase"
                  >
                    Company / Role (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={senderOrg}
                    onChange={(event) => setSenderOrg(event.target.value)}
                    placeholder="Startup, Agency, or Team"
                    className="mt-1.5 w-full border border-ink/20 bg-ivory/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.12em] text-ink uppercase"
                >
                  Project or Opportunity Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me about what you are building, the engineering challenge, or the role you are hiring for..."
                  className="mt-1.5 w-full resize-y border border-ink/20 bg-ivory/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-electric focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <Button type="submit" variant="dark" size="md">
                  Open in Email Client
                  <Send className="h-4 w-4" aria-hidden="true" />
                </Button>
                <span className="font-mono text-[11px] text-muted">
                  Based in {profile.location.country} · Open globally
                </span>
              </div>

              {briefFeedback && (
                <p
                  role="status"
                  className="border-l-2 border-electric bg-ivory/70 px-3.5 py-2.5 font-mono text-xs text-ink"
                >
                  {briefFeedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
