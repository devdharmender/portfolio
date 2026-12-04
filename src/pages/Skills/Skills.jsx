import { skillGroups } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";
import IconGlobe from "@/components/ui/icon-globe";
import { cn } from "@/lib/utils";

// The globe shows named technologies; concept entries stay in the lists below.
const hidden = new Set(["AJAX", "API Authentication", "API Validation", "Events", "Queued Jobs", "Laravel Mail", "SQL"]);
const globeSkills = skillGroups.flatMap((group) => group.skills).filter((skill) => !hidden.has(skill.name));

export default function Skills({ standalone }) {
  return (
    <Section
      id="skills"
      standalone={standalone}
      eyebrow="Skills"
      title="My technical toolkit"
      description="Organised by area, from the interfaces I build to the technologies I am learning now."
    >
      <Reveal className="mb-12">
        <IconGlobe items={globeSkills} />
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, i) => {
          const GroupIcon = group.icon;
          return (
            <Reveal key={group.title} delay={(i % 2) * 0.08} className={cn(group.wide && "md:col-span-2")}>
              <article className={cn("card card-hover h-full p-6", group.wide && "border-success/40")}>
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-text">
                    <GroupIcon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{group.title}</h3>
                    <p className="text-sm text-muted">{group.summary}</p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map(({ name, icon: Icon, color }) => (
                    <li key={name} className="chip">
                      <Icon className="h-4 w-4" style={{ color }} aria-hidden="true" />
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
