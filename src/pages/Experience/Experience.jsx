import { CheckCircle2 } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export default function Experience({ standalone }) {
  return (
    <Section
      id="experience"
      standalone={standalone}
      eyebrow="Experience"
      title="Professional journey"
      description="Roles where I have built and improved production web applications."
      className={cn(!standalone && "border-y border-line bg-surface/40")}
    >
      <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-10">
        {experiences.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-accent-text sm:-left-[47px]",
                job.current ? "bg-accent-text ring-4 ring-accent/25" : "bg-bg"
              )}
            />
            <Reveal>
              <article className="card card-hover p-6 md:grid md:grid-cols-[14rem_1fr] md:gap-8 md:p-8">
                <div>
                  <p className="font-mono text-sm text-accent-text">{job.period}</p>
                  {job.current && (
                    <p className="mt-3 inline-block rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
                      Current role
                    </p>
                  )}
                </div>
                <div className="mt-4 md:mt-0">
                  <h3 className="text-xl font-bold md:text-2xl">{job.role}</h3>
                  <p className="mt-1 font-semibold text-muted">{job.company}</p>
                  <ul className="mt-5 space-y-3">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted md:text-base">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <li key={tag} className="chip text-xs">{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
