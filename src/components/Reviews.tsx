"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "I've worked with trainers all over Manhattan and nothing comes close to Markedfitness. The attention to detail, the programming, the genuine care — it's next level. Down 30 lbs and stronger than I've ever been.",
    name: "Michael Torres",
    label: "Google Review",
  },
  {
    text: "As someone who was intimidated by gyms, walking into Markedfitness changed everything. They met me exactly where I was and pushed me just enough. Six months later, I ran my first half-marathon.",
    name: "Sarah Chen",
    label: "Google Review",
  },
  {
    text: "The small group sessions are the highlight of my week. Great energy, smart programming, and a coach who actually remembers your name and your goals. Worth every penny.",
    name: "David Okafor",
    label: "Google Review",
  },
];

function StarIcon({ className }: { className: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Reviews() {
  useScrollReveal();

  return (
    <section id="reviews" className="relative py-28 lg:py-36 bg-[var(--color-surface)] section-texture">
      {/* Top angled divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[calc(100%-1px)]">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block" preserveAspectRatio="none">
          <path d="M0 60L1440 60L1440 20L0 0L0 60Z" fill="var(--color-surface)" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating header */}
        <div className="text-center reveal">
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
            Reviews
          </span>
          <div className="mt-6">
            <span className="font-[family-name:var(--font-playfair)] text-[6rem] font-bold text-[var(--color-text)] leading-none">
              5
            </span>
          </div>
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className="w-6 h-6 text-[var(--color-accent)]"
              />
            ))}
          </div>
          <p className="mt-3 text-[var(--color-text-muted)] text-sm uppercase tracking-wide">
            Perfect Rating on Google
          </p>
        </div>

        {/* Review cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} relative bg-white rounded-2xl shadow-sm p-8 lg:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg`}
            >
              {/* Decorative quote mark */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-[var(--color-accent)] opacity-20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>

              <p className="text-[var(--color-text)] italic leading-[1.8]">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="mt-8 pt-6 border-t border-neutral-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[var(--color-text)]">
                      {review.name}
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {review.label}
                    </p>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <StarIcon
                        key={j}
                        className="w-3.5 h-3.5 text-[var(--color-accent)]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
