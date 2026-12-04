import { Award, GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export default function Education({ standalone }) {
  return (
    <Section
      id="education"
      standalone={standalone}
      eyebrow="Education"
      title="Education & learning"
      description="Academic background, certifications and the skills I am building now."
      className={cn(!standalone && "border-y border-line bg-surface/40")}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal key={item.title} delay={(i % 2) * 0.08}>
            <article className="card card-hover flex h-full flex-col p-6 md:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent-text">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="chip rounded-full font-mono text-xs">{item.period}</p>
              </div>
              <h3 className="mt-5 text-xl font-bold leading-snug">{item.title}</h3>
              <p className="mt-1 text-muted">{item.school}</p>
              <ul className="mt-auto space-y-2 pt-5">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex items-center gap-2.5 text-sm font-medium">
                    <Award className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
