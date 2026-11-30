import { siteData } from "@/data";

export function GraduationCard() {
  const degree = siteData.graduation;

  return (
    <article className="relative mb-5 overflow-hidden rounded-[20px] border border-[#9d8250]/65 bg-[#142d32] p-6 shadow-[0_20px_65px_rgba(0,0,0,0.16)] sm:p-8 lg:p-10">
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-[#c4a15d]/[0.07] blur-3xl"
      />

      <div className="relative">
        {/* Top metadata */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c4a15d]/35 bg-[#c4a15d]/8 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-[#dfc58e]">
            <span className="size-1.5 rounded-full bg-[#d9b979]" />
            {degree.status}
          </span>

          <span className="font-mono text-[10px] tracking-[0.12em] text-[#c4a15d]">
            ACADEMIC RECORD · {degree.period}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Degree information and academic overview */}
          <div className="flex flex-col">
            <div className="mb-5 flex items-center gap-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-full border border-[#c4a15d]/50 bg-[#c4a15d]/9 text-[#d9b979]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-7"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" />
                  <path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5" />
                  <path d="M22 9v6" />
                </svg>
              </div>

              <div>
                <p className="text-[9px] font-bold tracking-[0.18em] text-[#d9b979]">
                  {degree.label}
                </p>
                <p className="mt-1 text-[10px] text-[#a9bdb5]">
                  {degree.classification}
                </p>
              </div>
            </div>

            <h3 className="font-editorial text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f1e9d9]">
              {degree.title}
            </h3>

            <p className="mt-2 font-editorial text-[clamp(1.3rem,2.5vw,1.8rem)] italic text-[#d9b979]">
              {degree.field}
            </p>

            {/* Institution */}
            <div className="mt-6 border-t border-[#9d8250]/30 pt-5">
              <p className="text-[12px] font-bold tracking-[0.04em] text-[#e5e4d9]">
                {degree.institution}
              </p>

              <p className="mt-1 text-[11px] leading-[1.7] text-[#a9bdb5]">
                {degree.university}
              </p>

              <span className="mt-3 inline-flex items-center rounded border border-[#c4a15d]/30 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-[#d9b979]">
                {degree.abbreviation}
              </span>
            </div>

            {/* Academic overview */}
            <div className="mt-7 border-t border-[#9d8250]/30 pt-5">
              <p className="text-[9px] font-bold tracking-[0.2em] text-[#d9b979]">
                A FOUNDATION IN SCIENCE & ENGINEERING
              </p>

              <p className="mt-4 max-w-xl text-[12px] leading-[1.9] text-[#bdc9c1] sm:text-[13px]">
                {degree.description}
              </p>
            </div>
          </div>

          {/* Selected areas of study */}
          <div className="flex flex-col border-t border-[#9d8250]/30 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="mb-5 text-[9px] font-bold tracking-[0.2em] text-[#d9b979]">
              SELECTED AREAS OF STUDY
            </p>

            <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
              {degree.subjectGroups.map((group, index) => (
                <div key={group.title}>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="font-mono text-[9px] text-[#d9b979]/65">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h4 className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#dfc58e]">
                      {group.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-full border border-[#c4a15d]/30 bg-[#c4a15d]/6 px-2.5 py-1.5 text-[9px] leading-normal text-[#e3d6b8] transition-colors hover:border-[#c4a15d]/60 hover:bg-[#c4a15d]/12"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom academic seal */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#9d8250]/30 pt-5">
          <span className="text-[9px] font-bold tracking-[0.16em] text-[#c4a15d]">
            {degree.abbreviation} · {degree.period}
          </span>

          <span className="inline-flex items-center gap-2 text-[9px] font-semibold tracking-[0.12em] text-[#d9b979]">
            <span className="size-1 rounded-full bg-[#d9b979]" />
            ACADEMIC ACHIEVEMENT
          </span>
        </div>
      </div>
    </article>
  );
}
