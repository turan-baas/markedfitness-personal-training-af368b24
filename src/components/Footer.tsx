export default function Footer() {
  return (
    <footer className="relative bg-[var(--color-primary)] text-white">
      {/* Top angled divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[calc(100%-1px)]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 0L0 20L0 60Z" fill="var(--color-primary)" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Left - Brand */}
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-2xl font-bold tracking-tight">
              Marked<span className="text-[var(--color-accent)]">fitness</span>
            </p>
            <p className="mt-4 text-white/50 leading-relaxed max-w-xs">
              Premium personal training in the heart of New York City. Your
              transformation starts here.
            </p>
          </div>

          {/* Center - Nav links */}
          <div>
            <h3 className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {[
                { href: "#home", label: "Home" },
                { href: "#about", label: "About" },
                { href: "#services", label: "Services" },
                { href: "#reviews", label: "Reviews" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/60 hover:text-[var(--color-accent)] transition-colors duration-200 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right - Contact */}
          <div>
            <h3 className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              Contact
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+19298885926"
                className="flex items-center gap-3 text-white/60 hover:text-[var(--color-accent)] transition-colors"
              >
                <svg
                  className="w-4 h-4 flex-shrink-0"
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
                (929) 888-5926
              </a>
              <div className="flex items-start gap-3 text-white/60">
                <svg
                  className="w-4 h-4 flex-shrink-0 mt-0.5"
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
                137 5th Ave, New York, NY 10010
              </div>
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              &copy; 2026 Markedfitness Personal Training. All rights reserved.
            </p>
            <p className="text-white/20 text-xs">
              Flatiron District, New York City
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
