import { profile, services, stats } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";
import companyLogo from "@/assets/images/images.jpeg";
import portrait from "@/assets/images/portrait.jpg";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Turning real-world problems into dependable software"
      className="border-y border-line bg-surface/40"
    >
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <Reveal className="min-w-0 space-y-5 text-base leading-relaxed text-muted md:text-lg">
          <p>
            I’m a Laravel developer who enjoys building fast, scalable and user-friendly web applications.
            I specialise in efficient back-end systems, relational databases and optimised APIs with
            Laravel, CodeIgniter and MySQL.
          </p>
          <p>
            My work ranges from auto-repair CRMs to health monitoring platforms and rural innovation
            systems, always with a focus on clean architecture, performance and practical problem solving.
            I’m growing towards full-stack development and keep learning along the way.
          </p>
          <div className="card flex items-center gap-4 p-4">
            <img src={companyLogo} alt="" className="h-14 w-14 rounded-xl bg-white object-contain p-1" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted">Currently at</p>
              <p className="text-base font-bold text-fg">{profile.company}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <div className="card mx-auto max-w-sm overflow-hidden">
            <img
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              width={864}
              height={1104}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </Reveal>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end bg-surface p-6">
            <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
            <dd className="text-3xl font-extrabold tracking-tight">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {services.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <article className="card card-hover h-full p-6">
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent-text">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
