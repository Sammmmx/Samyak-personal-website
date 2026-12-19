import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = PROFILE.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-zinc-200 px-6 py-20 lg:px-8 lg:py-24 dark:border-zinc-800/80"
    >
      <Reveal className="rounded-2xl border border-zinc-200 bg-white p-8 lg:p-12 dark:border-zinc-800/90 dark:bg-[#0E0E13]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left Side: Direct Contact Headline & Email Actions */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-amber-700 dark:text-amber-400">
              05. Contact
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-zinc-950 lg:text-4xl dark:text-zinc-50">
              Let’s talk backend engineering, security, or upcoming roles.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-600 lg:text-base dark:text-zinc-400">
              Reach out directly via email or connect on GitHub and LinkedIn.
              Based in {PROFILE.location} and open to software engineering
              opportunities.
            </p>

            {/* Primary Email Copy & Mailto Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-amber-600 px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-zinc-300 bg-zinc-50 px-5 text-sm font-medium whitespace-nowrap text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-zinc-700 dark:bg-[#14141B] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-[#1B1B24]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <p
              className="mt-3 font-mono text-xs text-zinc-500 dark:text-zinc-400"
              aria-live="polite"
            >
              {copied
                ? `Copied ${PROFILE.email} to clipboard`
                : PROFILE.email}
            </p>
          </div>

          {/* Right Side: Clean Direct Directory Links */}
          <div className="divide-y divide-zinc-200 border-t border-zinc-200 lg:col-span-5 lg:border-t-0 dark:divide-zinc-800/80 dark:border-zinc-800/80">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-amber-700 dark:hover:text-amber-400"
            >
              <div>
                <p className="font-semibold text-zinc-950 group-hover:text-amber-700 dark:text-zinc-100 dark:group-hover:text-amber-400">
                  GitHub
                </p>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  github.com/Sammmmx
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-400"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-amber-700 dark:hover:text-amber-400"
            >
              <div>
                <p className="font-semibold text-zinc-950 group-hover:text-amber-700 dark:text-zinc-100 dark:group-hover:text-amber-400">
                  LinkedIn
                </p>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  linkedin.com/in/samyak-narnaware
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-400"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-amber-700 dark:hover:text-amber-400"
            >
              <div>
                <p className="font-semibold text-zinc-950 group-hover:text-amber-700 dark:text-zinc-100 dark:group-hover:text-amber-400">
                  Resume PDF
                </p>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {PROFILE.resumeFileName}
                </p>
              </div>
              <Download
                className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-y-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-400"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
