import { skillGroups } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export default function Skills({ standalone }) {
  return (
    <Section
      id="skills"
      standalone={standalone}
      eyebrow="Skills"
      title="My technical toolkit"
      description="The languages, frameworks and tools I use to design, build and ship web applications."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.08} className={cn(group.wide && "md:col-span-2")}>
            <article className="card card-hover h-full p-6">
              <h3 className="text-lg font-bold">{group.title}</h3>
              <p className="mt-1 text-sm text-muted">{group.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map(({ name, icon: Icon }) => (
                  <li key={name} className="chip">
                    <Icon className="h-4 w-4 text-accent-text" aria-hidden="true" />
                    {name}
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
