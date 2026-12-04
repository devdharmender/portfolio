import { ArrowUpRight } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";

function ProjectCard({ project }) {
  const host = project.url ? new URL(project.url).hostname.replace(/^www\./, "") : project.title;

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="border-b border-line bg-surface-2">
        <div className="flex items-center gap-1.5 px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
          <span className="ml-3 truncate font-mono text-xs text-muted">{host}</span>
        </div>
        <div className="aspect-[16/9] overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              className="h-full w-full object-cover object-left-top transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            // No public screenshot for this project, so show a title cover.
            <div aria-hidden="true" className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-accent/30 via-surface to-success/20 p-6 text-center transition duration-500 group-hover:scale-[1.04]">
              <span className="text-gradient text-4xl font-extrabold tracking-tight">{project.title}</span>
              <span className="mt-2 text-sm text-muted">{project.category}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-xs uppercase tracking-wider text-accent-text">{project.category}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug">{project.title}</h3>
        {project.company && <p className="mt-1 text-sm font-semibold text-success">{project.company}</p>}
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent-text">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="chip text-xs">{tag}</li>
            ))}
          </ul>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline"
            >
              Visit live site
              <span className="sr-only">: {project.title} (opens in a new tab)</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <p className="mt-5 text-sm text-muted">Private business application</p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ standalone }) {
  return (
    <Section
      id="projects"
      standalone={standalone}
      className={standalone ? undefined : "border-y border-line bg-surface/40"}
      eyebrow="Projects"
      title="Selected work"
      description="Platforms and CRMs I have helped build for HR and payroll, retail, public health, rural innovation and customer service."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      <p className="mt-10 text-center text-muted">
        More code on{" "}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-text hover:underline">
          GitHub
        </a>
        .
      </p>
    </Section>
  );
}
