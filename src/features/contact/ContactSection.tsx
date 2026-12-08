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
    <section
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden bg-plum py-20 text-canvas sm:py-28 lg:py-32"
    >
      <div
        className="hero-atmosphere pointer-events-none absolute inset-0 opacity-80"
        aria-hidden="true"
      />
      <div
        className="bg-studio-grid-dark pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Theatrical Closing Headline */}
        <div className="border-b border-canvas/15 pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
            <span className="bg-lime px-2.5 py-0.5 font-bold text-plum">05</span>
            <span className="text-lavender">Contact &amp; Collaboration</span>
          </div>

          <h2 className="mt-6 font-art text-[clamp(1.85rem,6.4vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-canvas">
            LET&apos;S BUILD SOMETHING <span className="text-coral">THAT</span>{' '}
            <span className="text-lime">MATTERS.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-canvas/80 sm:text-lg">
            Open to software engineering roles, freelance builds, startup collaborations, and
            meaningful technical challenges worldwide.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <div className="space-y-5 lg:col-span-6">
            {/* Primary Email Stage */}
            <div className="border border-canvas/20 bg-plum-deep/90 p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-lime uppercase">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Direct Email
              </span>

              <p className="mt-4 break-all font-art text-2xl font-bold tracking-tight text-canvas sm:text-3xl">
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
                  className="inline-flex cursor-pointer items-center gap-2 border border-canvas/25 px-4 py-2.5 font-mono text-xs tracking-wider text-canvas uppercase transition-colors hover:border-lime hover:text-lime"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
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

            {/* Channel Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={profile.contact.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-canvas/15 bg-plum-soft/80 p-5 transition-colors hover:border-lime"
              >
                <div className="flex items-center justify-between text-lime">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-5">
                  <p className="font-display text-base font-bold text-canvas">WhatsApp</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted-dark">
                    {profile.contact.whatsapp.displayNumber}
                  </p>
                </div>
              </a>

              {hasLinkedin && (
                <a
                  href={profile.contact.linkedin.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-canvas/15 bg-plum-soft/80 p-5 transition-colors hover:border-lavender"
                >
                  <div className="flex items-center justify-between text-lavender">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lavender"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-bold text-canvas">LinkedIn</p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-dark">
                      Connect professionally
                    </p>
                  </div>
                </a>
              )}

              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-canvas/15 bg-plum-soft/80 p-5 transition-colors hover:border-coral"
                >
                  <div className="flex items-center justify-between text-coral">
                    <Github className="h-5 w-5" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-coral"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-bold text-canvas">
                      GitHub · Public Repo
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-dark">
                      Review this portfolio&apos;s code
                    </p>
                  </div>
                </a>
              )}

              {hasResume ? (
                <a
                  href={profile.contact.resume.url!}
                  download
                  className="group flex flex-col justify-between border border-lime bg-lime p-5 text-plum transition-colors hover:border-coral hover:bg-coral hover:text-white"
                >
                  <div className="flex items-center justify-between">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-bold">Resume PDF</p>
                    <p className="mt-0.5 font-mono text-[11px]">Download CV</p>
                  </div>
                </a>
              ) : (
                <a
                  href={buildMailtoHref(
                    displayEmail,
                    'Resume / CV Request — ASTRON XOM',
                    'Hello Astron,\n\nI would like to request your latest Resume / CV.\n',
                  )}
                  className="group flex flex-col justify-between border border-lime bg-lime p-5 text-plum transition-colors hover:border-coral hover:bg-coral hover:text-white"
                >
                  <div className="flex items-center justify-between">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-bold">Resume / CV</p>
                    <p className="mt-0.5 font-mono text-[11px]">Request latest PDF via email</p>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Right Project Brief Composer */}
          <div className="border border-canvas/15 bg-canvas p-6 text-plum sm:p-8 lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-coral uppercase">
              Start a Conversation
            </p>
            <h3 className="mt-2 font-art text-2xl font-extrabold tracking-tight text-plum">
              Share a role, project, or collaboration idea
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Compose a quick note below. It prepares a structured email directly in your client
              with zero third-party data tracking.
            </p>

            <form onSubmit={(e) => void handleSubmitBrief(e)} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.12em] text-plum uppercase"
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
                    className="mt-1.5 w-full border border-plum/20 bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/70 focus:border-coral focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block font-mono text-[11px] tracking-[0.12em] text-plum uppercase"
                  >
                    Company / Role (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={senderOrg}
                    onChange={(event) => setSenderOrg(event.target.value)}
                    placeholder="Startup, Agency, or Team"
                    className="mt-1.5 w-full border border-plum/20 bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/70 focus:border-coral focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.12em] text-plum uppercase"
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
                  className="mt-1.5 w-full resize-y border border-plum/20 bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/70 focus:border-coral focus:outline-none"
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
                  className="border-l-2 border-coral bg-white px-3.5 py-2.5 font-mono text-xs text-plum"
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
