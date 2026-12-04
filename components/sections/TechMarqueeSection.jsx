const STACK_HIGHLIGHTS = [
  "Next.js",
  "React.js",
  "Node.js",
  "NestJS",
  "Python",
  "Java",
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

export function TechMarqueeSection() {
  return (
    <section
      aria-label="Core Technology Capabilities"
      className="border-b border-line bg-alabaster/70 py-4 sm:py-5 overflow-hidden"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="flex w-max animate-marquee gap-6 sm:gap-10">
            {[...STACK_HIGHLIGHTS, ...STACK_HIGHLIGHTS].map((tech, idx) => (
              <div
                key={`${tech}-${idx}`}
                className="flex items-center gap-2.5 text-xs sm:text-sm font-mono font-medium text-muted whitespace-nowrap"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent/60"
                  aria-hidden="true"
                />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
