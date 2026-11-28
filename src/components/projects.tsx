import { siteData } from "@/data";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { sectionSpacing, siteContainer } from "@/lib/styles";

export function Projects() {
  return (
    <section className={`${sectionSpacing} border-b border-line bg-[#091e23]`} id="projects">
      <div className={siteContainer}>
        <Reveal>
        <SectionHeading
          eyebrow="Beyond the classroom"
          index="06"
          title="I build apps and software too. It's on my"
          accent={
            <>
              {" "}
              <a
                href="https://github.com/abhi-ghosh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                className="inline-flex items-baseline gap-[0.12em] whitespace-nowrap transition-colors hover:text-copy"
              >
                GitHub
                <span aria-hidden="true" className="font-sans text-[0.6em]">↗</span>
              </a>
              {" "}
              <span className="text-white"> & </span>
              {" "}
              <a
                href="https://abhiwillcode.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my developer portfolio"
                className="inline-flex items-baseline gap-[0.12em] whitespace-nowrap transition-colors hover:text-copy"
              >
                Dev Portfolio
                <span aria-hidden="true" className="font-sans text-[0.6em]">↗</span>
              </a>
            </>
          }
        />
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-x-5 border-t border-line-strong md:grid-cols-2">
          {siteData.projects.map((project, index) => (
            <Reveal
              key={project.name}
              delay={index * 0.035}
              className="h-full"
            >
              <article className="grid h-full grid-cols-[24px_minmax(0,1fr)] items-start gap-3 border-b border-line-strong px-3 py-5 transition-colors duration-200 hover:bg-white/[0.018] sm:grid-cols-[30px_minmax(0,1fr)] sm:gap-4 sm:py-6">
                <span className="pt-1 font-mono text-[10px] text-mint">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex min-w-0 flex-col">
                  <span className="text-[8px] font-extrabold tracking-[0.14em] text-mint">
                    {project.category}
                  </span>

                  <h3 className="mt-1 font-editorial text-[22px] font-medium leading-[1.2] text-copy sm:text-[23px]">
                    {project.name}
                  </h3>

                  <p className="mt-1 max-w-195 text-[11px] leading-[1.65] text-muted">
                    {project.description}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2 py-0.5 text-[8px] text-[#b4c7c1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex justify-start pt-5">
                    {project.href ? (
                      <a
                        className="inline-flex items-center gap-2 whitespace-nowrap text-[10px] font-bold text-copy transition hover:text-mint"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.linkLabel ?? siteData.ui.openProject}
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className="text-[9px] font-bold text-mint">
                        {project.note}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
