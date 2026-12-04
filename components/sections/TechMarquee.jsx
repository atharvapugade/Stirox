"use client";

const STACK_ITEMS = [
  "Next.js",
  "React.js",
  "Node.js",
  "Python",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MongoDB",
  "Generative AI",
  "Machine Learning",
  "AWS",
  "Google Cloud",
  "Docker",
  "REST APIs",
];

export function TechMarquee() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <section
      aria-label="Core Technologies"
      className="py-5 sm:py-6 bg-alabaster border-b border-line overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <span className="hidden md:inline-block shrink-0 text-[11px] font-mono uppercase tracking-[0.2em] text-subtle">
            Core Stack
          </span>

          <div className="relative flex-1 overflow-hidden mask-fade-x group">
            <div className="flex w-max items-center gap-3 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {repeated.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center rounded-full border border-line bg-white px-4 py-1.5 text-xs font-mono text-ink shadow-[0_1px_2px_rgba(15,23,42,0.03)] whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
