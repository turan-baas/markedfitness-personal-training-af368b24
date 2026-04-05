"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        bgRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-primary)]"
    >
      {/* Background image with parallax */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <div
          className="absolute inset-0 scale-[1.2]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Accent gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30" />

      {/* Subtle geometric accents on top of image */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Large accent glow */}
        <div className="animate-float-slow absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[var(--color-accent)]/[0.05] blur-3xl" />

        {/* Floating geometric shapes */}
        <div className="animate-float absolute top-1/4 left-[10%] w-32 h-32 border border-[var(--color-accent)]/15 rotate-45 rounded-lg" />
        <div className="animate-float-slow absolute bottom-1/4 right-[15%] w-48 h-48 border border-white/[0.06] rounded-full" />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-[40%] w-[1px] h-full bg-gradient-to-b from-transparent via-[var(--color-accent)]/15 to-transparent rotate-[15deg] origin-top" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Small tagline above */}
        <div className="animate-fade-in-up mb-6">
          <span className="inline-block text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.25em] font-medium border border-[var(--color-accent)]/30 px-5 py-2 rounded-full backdrop-blur-sm bg-black/20">
            Premium Personal Training
          </span>
        </div>

        {/* Business name - massive */}
        <h1
          className="font-[family-name:var(--font-playfair)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white tracking-[-0.03em] leading-[1.05] animate-fade-in-up drop-shadow-lg"
          style={{ animationDelay: "0.2s" }}
        >
          Marked<span className="text-[var(--color-accent)]">fitness</span>
          <br />
          <span className="text-white/90 text-[1.8rem] md:text-[2.5rem] lg:text-[3rem] font-semibold tracking-[-0.02em]">
            Personal Training
          </span>
        </h1>

        {/* Tagline */}
        <p
          className="mt-8 max-w-xl mx-auto text-white/70 text-lg md:text-xl font-[family-name:var(--font-inter)] font-normal leading-relaxed animate-fade-in-up drop-shadow-sm"
          style={{ animationDelay: "0.4s" }}
        >
          Elevate your fitness journey with bespoke training programs
          crafted in the heart of New York City.
        </p>

        {/* CTA */}
        <div
          className="mt-12 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#contact"
            className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Start Your Transformation
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in-up"
          style={{ animationDelay: "1s" }}
        >
          <div className="animate-scroll-bounce w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent mx-auto" />
        </div>
      </div>

      {/* Bottom angled divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L1440 80L1440 20C1200 60 720 0 0 40L0 80Z"
            fill="var(--color-bg)"
          />
        </svg>
      </div>
    </section>
  );
}
