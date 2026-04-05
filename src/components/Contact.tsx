"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="contact" className="relative py-28 lg:py-36 bg-[var(--color-bg)]">
      {/* Top curved divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[calc(100%-1px)]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 0C1080 50 360 50 0 0L0 60Z" fill="var(--color-bg)" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left column - Contact info & form */}
          <div className="reveal">
            <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
              Contact
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-[var(--color-text)] tracking-[-0.02em] leading-tight">
              Get in Touch
            </h2>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-12 h-[2px] bg-[var(--color-accent)]" />
              <div className="w-3 h-3 rounded-full border-2 border-[var(--color-accent)]" />
            </div>
            <p className="mt-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
              Ready to start your transformation? Reach out and we&apos;ll set
              up your free consultation.
            </p>

            {/* Contact details */}
            <div className="mt-10 space-y-6">
              {/* Phone */}
              <a
                href="tel:+19298885926"
                className="flex items-center gap-4 group"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all duration-300">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Phone
                  </p>
                  <p className="font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                    (929) 888-5926
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Location
                  </p>
                  <p className="font-medium text-[var(--color-text)]">
                    137 5th Ave, New York, NY 10010
                  </p>
                </div>
              </div>

              {/* Google Maps button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=137+5th+Ave+New+York+NY+10010"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
                Open in Google Maps
              </a>
            </div>

            {/* Contact Form */}
            <form className="mt-12 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all duration-200"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all duration-200"
                />
              </div>
              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] resize-none transition-all duration-200"
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.02] hover:shadow-xl hover:brightness-110 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right column - Map placeholder */}
          <div className="reveal reveal-delay-1">
            <div className="relative w-full h-full min-h-[400px] lg:min-h-0 rounded-2xl overflow-hidden bg-[var(--color-primary)] border-2 border-[var(--color-accent)]/20">
              {/* Stylized map illustration */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
              </div>

              {/* Map pin */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/20 animate-ping absolute inset-0" />
                  <div className="relative w-16 h-16 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-[var(--color-accent)]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Street labels */}
              <div className="absolute top-1/3 left-8 text-white/20 text-xs tracking-widest uppercase rotate-[-90deg] origin-left">
                5th Avenue
              </div>
              <div className="absolute top-[45%] right-8 text-white/15 text-xs tracking-widest uppercase">
                E 20th St
              </div>

              {/* Business info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-[family-name:var(--font-playfair)] text-white font-semibold">
                  Markedfitness Personal Training
                </p>
                <p className="text-white/60 text-sm mt-1">
                  137 5th Ave, New York, NY 10010
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
