"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "1-on-1 Personal Training",
    description:
      "Fully customized sessions designed around your unique body, goals, and schedule. Whether you're training for strength, weight loss, or athletic performance, each workout is built with precision and adapted in real-time.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      </svg>
    ),
  },
  {
    title: "Nutrition & Lifestyle Coaching",
    description:
      "Training is only half the equation. Our coaches work with you to build sustainable nutrition habits, optimize recovery, and align your daily routines with your fitness ambitions — no fad diets, no shortcuts.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    ),
  },
  {
    title: "Small Group Strength Sessions",
    description:
      "The energy of a group with the attention of personal training. Our small group sessions (max 4 people) combine programmed strength work with accountability and camaraderie — ideal for those who thrive in a team setting.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
        />
      </svg>
    ),
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section id="services" className="relative py-28 lg:py-36 bg-[var(--color-surface)] section-texture">
      {/* Top curved divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[calc(100%-1px)]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 0C1080 50 360 50 0 0L0 60Z" fill="var(--color-surface)" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
            Services
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-[var(--color-text)] tracking-[-0.02em] leading-tight">
            What We Offer
          </h2>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="w-12 h-[2px] bg-[var(--color-accent)]" />
            <div className="w-3 h-3 rounded-full border-2 border-[var(--color-accent)]" />
            <div className="w-12 h-[2px] bg-[var(--color-accent)]" />
          </div>
          <p className="mt-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
            Every program is built from the ground up — because your goals
            deserve more than a one-size-fits-all approach.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group bg-white border border-neutral-200 rounded-2xl p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[var(--color-accent)]/10 hover:border-[var(--color-accent)]/40`}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-[var(--color-text)]">
                {service.title}
              </h3>
              <p className="mt-3 text-[var(--color-text-muted)] leading-[1.8]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA below cards */}
        <div className="mt-16 text-center reveal">
          <p className="text-[var(--color-text-muted)] mb-6">
            Not sure which program is right for you?
          </p>
          <a
            href="#contact"
            className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
