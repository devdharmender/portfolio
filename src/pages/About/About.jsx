import { profile, services, yearsOfExperience } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";
import companyLogo from "@/assets/images/images.jpeg";

const Key = ({ children }) => <span className="text-sky-300">{children}</span>;
const Str = ({ children }) => <span className="text-emerald-300">&apos;{children}&apos;</span>;
const Lit = ({ children }) => <span className="text-amber-300">{children}</span>;

function CodeCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-[#0b1020] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-slate-700/60 px-4 py-3" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
        <span className="ml-2 font-mono text-xs text-slate-400">developer.js</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-slate-300">
        <code>
          <span className="text-pink-300">const</span> developer = {"{"}{"\n"}
          {"  "}<Key>name</Key>: <Str>{profile.name}</Str>,{"\n"}
          {"  "}<Key>role</Key>: <Str>{profile.role}</Str>,{"\n"}
          {"  "}<Key>stack</Key>: [<Str>Laravel</Str>, <Str>PHP</Str>, <Str>MySQL</Str>],{"\n"}
          {"  "}<Key>learning</Key>: <Str>Java</Str>,{"\n"}
          {"  "}<Key>yearsOfExperience</Key>: <Lit>{yearsOfExperience}</Lit>,{"\n"}
          {"  "}<Key>problemSolver</Key>: <Lit>true</Lit>,{"\n"}
          {"  "}<Key>quickLearner</Key>: <Lit>true</Lit>,{"\n"}
          {"};"}
        </code>
      </pre>
    </div>
  );
}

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
          <CodeCard />
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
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
