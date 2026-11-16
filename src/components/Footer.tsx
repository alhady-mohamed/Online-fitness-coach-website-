import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Youtube } from 'lucide-react';

/**
 * Clean architectural footer with brand info, navigation links,
 * validated newsletter subscription input, and social links.
 */
export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setEmailError('');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail.trim())) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#090e1a] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand summary */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              VANGUARD
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xs">
              Private strength &amp; conditioning studio in Los Angeles and personalized online
              coaching worldwide.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vanguard on Instagram"
                className="p-2 rounded-lg bg-[#162033] border border-white/10 text-slate-300 hover:text-[#22c55e] hover:border-[#22c55e]/50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vanguard on YouTube"
                className="p-2 rounded-lg bg-[#162033] border border-white/10 text-slate-300 hover:text-[#22c55e] hover:border-[#22c55e]/50 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#programs" className="text-slate-400 hover:text-white transition-colors">
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-white transition-colors">
                  About Coach Marcus
                </a>
              </li>
              <li>
                <a
                  href="#transformation"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Client Transformations
                </a>
              </li>
              <li>
                <a href="#timer" className="text-slate-400 hover:text-white transition-colors">
                  Tabata Interval Timer
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-white transition-colors">
                  BMI &amp; Assessment
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-5">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Weekly Training Brief
            </h3>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              One practical strength &amp; nutrition memo every Sunday morning. Zero spam.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#22c55e]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Subscribed—watch your inbox this Sunday.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address for newsletter
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 px-3.5 py-2.5 text-sm bg-[#162033] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22c55e]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                {emailError && (
                  <p role="alert" className="mt-2 text-xs text-rose-400">
                    {emailError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Vanguard Performance Coaching. All rights reserved.</p>
          <p>Los Angeles, CA · NSCA Certified Strength &amp; Conditioning</p>
        </div>
      </div>
    </footer>
  );
}
