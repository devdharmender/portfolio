import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile, socials, stats } from "@/data/portfolio";
import portrait from "@/assets/images/portrait.jpg";
import resume from "@/assets/images/updatedResume.pdf";

const focus = ["Laravel 12", "REST APIs", "MySQL", "Queues & Events", "API Authentication"];

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pt-36">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-[120px]" />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.p {...rise(0)} className="chip mb-6 rounded-full">
              <span className="h-2 w-2 shrink-0 rounded-full bg-success" />
              {profile.role} at {profile.company}
            </motion.p>

            <motion.h1 {...rise(0.08)} className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl xl:text-[3.4rem]">
              Hi, I’m {profile.name}.
              <span className="text-gradient mt-2 block pb-1">I build reliable Laravel applications.</span>
            </motion.h1>

            <motion.p {...rise(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              I create fast, secure and scalable web applications, with clean back-end architecture,
              well-designed databases and APIs that solve real problems.
            </motion.p>

            <motion.ul {...rise(0.22)} className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
              {focus.map((item) => (
                <li key={item} className="chip font-mono text-xs">{item}</li>
              ))}
            </motion.ul>

            <motion.div {...rise(0.28)} className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/projects" className="btn-primary">
                View my work <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={resume} download="Dharmender-Kumar-Resume.pdf" className="btn-secondary">
                <Download className="h-4 w-4" /> Download resume
              </a>
              <div className="flex gap-2 sm:ml-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn h-11 w-11" aria-label={label}>
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div {...rise(0.15)} className="relative mx-auto w-full max-w-sm">
            <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-br from-accent/50 to-success/30" />
            <div className="card relative overflow-hidden rounded-[1.75rem]">
              <img
                src={portrait}
                alt={`Portrait of ${profile.name}`}
                width={864}
                height={1104}
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/55 px-4 py-3 text-white backdrop-blur-md">
                <MapPin className="h-5 w-5 shrink-0 text-blue-300" />
                <span className="text-sm font-medium">{profile.location}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.dl {...rise(0.35)} className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end bg-surface p-6">
              <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
