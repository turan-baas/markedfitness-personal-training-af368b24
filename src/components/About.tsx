"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className="relative py-28 lg:py-36 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text column - 60% */}
          <div className="lg:col-span-3 reveal">
            <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
              About Us
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold text-[var(--color-text)] tracking-[-0.02em] leading-tight">
              Where Discipline Meets
              <br />
              Transformation
            </h2>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-12 h-[2px] bg-[var(--color-accent)]" />
              <div className="w-3 h-3 rounded-full border-2 border-[var(--color-accent)]" />
            </div>
            <div className="mt-8 space-y-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
              <p>
                Nestled along Fifth Avenue in the vibrant Flatiron District,
                Markedfitness Personal Training was born from a simple belief:
                that every individual deserves a fitness experience tailored
                entirely to them. We didn&apos;t set out to build just another
                gym &mdash; we set out to build a space where real change happens.
              </p>
              <p>
                With over a decade of experience working alongside New Yorkers
                from all walks of life, our certified trainers bring the science,
                the strategy, and the genuine passion needed to help you break
                through plateaus and discover what your body is truly capable of.
                From strength conditioning to mobility work, every session is
                designed with intention.
              </p>
              <p>
                This city runs fast, and so do we. But inside our studio, time
                slows down. It&apos;s your hour, your goals, your journey &mdash;
                and we&apos;re honored to walk it with you.
              </p>
            </div>
          </div>

          {/* Decorative element - 40% */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative">
              {/* Abstract composition */}
              <div className="relative w-full aspect-square max-w-sm mx-auto">
                {/* Large circle */}
                <div className="absolute inset-0 rounded-full border-2 border-[var(--color-accent)]/20" />
                {/* Filled accent shape */}
                <div className="absolute top-8 right-8 w-32 h-32 bg-[var(--color-accent)]/10 rounded-2xl rotate-12" />
                {/* Rating display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-[family-name:var(--font-playfair)] text-[6rem] font-bold text-[var(--color-text)] leading-none">
                    5.0
                  </span>
                  <div className="flex gap-1 mt-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-[var(--color-accent)]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="mt-2 text-sm text-[var(--color-text-muted)] tracking-wide uppercase">
                    Perfect Rating
                  </span>
                </div>
                {/* Bottom accent */}
                <div className="absolute bottom-4 left-4 w-24 h-24 border border-[var(--color-surface)] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
