import { useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "@/assets/css/tomorrow.css";
import "@/assets/css/hero.css";
import Meteors from "@/components/ui/meteors";
import SparklesText from "@/components/ui/sparkles-text";
import { FlipWords } from "@/components/ui/flip-words";
import { profile } from "@/data/portfolio";
import resume from "@/assets/images/updatedResume.pdf";

const words = [
  "Software Developer At AKC WEB TECH PVT. LTD.",
  "Professional with Laravel Framework",
  "Learning Java with GeeksforGeeks",
  "Comfortable with Mac operating system",
];

const code = `
const profile = {
    name: 'Dharmender Kumar',
    title: 'Software Developer | Laravel 12 Specialist | JAVA Learner',
    skills: [
        'Laravel', 'CodeIgniter', 'Php', 'MySQL/SQL',
        'JavaScript (ES6+)', 'Tailwind CSS', 'JQuery', 'AJAX',
        'Bootstrap', 'GIT', 'Github', 'Postman', 'NPM',
        'API development', 'API Authentication',
    ],
    hardWorker: true,
    quickLearner: true,
    problemSolver: true,
    yearsOfExperience: 2,
    hireable: function() {
        return (
            this.hardWorker &&
            this.problemSolver &&
            this.skills.length >= 5 &&
            this.yearsOfExperience >= 2
        );
    }
};
  `;

const GridBackground = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
    <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black)]">
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" className="absolute inset-0">
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="none" stroke="white" strokeWidth="0.5" className="animate-gridPulse opacity-40" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  </div>
);

export default function Hero() {
  const codeRef = useRef(null);

  useEffect(() => {
    Prism.highlightElement(codeRef.current);
  }, []);

  return (
    <div className="relative bg-[#020617] font-system text-white">
      <section className="relative flex min-h-screen items-center justify-center px-4 pb-10 pt-20 sm:px-6 md:pt-0 lg:px-8 lg:pb-0">
        <GridBackground />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Meteors number={10} />
        </div>

        <div className="container relative z-10 mx-auto flex flex-col items-center justify-between py-8 md:py-10 md:pt-28 lg:flex-row lg:py-12 xl:pt-28">
          {/* Left column: introduction */}
          <div className="relative mb-12 w-full lg:mb-0 lg:w-1/2">
            <div aria-hidden="true" className="absolute hidden h-64 w-64 rounded-full bg-blue-500/10 blur-3xl lg:-left-20 lg:-top-20 lg:block" />
            <div aria-hidden="true" className="absolute hidden h-64 w-64 rounded-full bg-teal-500/10 blur-3xl lg:-right-20 lg:top-40 lg:block" />

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-700/50 bg-gray-800/50 px-3 py-2 backdrop-blur-sm sm:mb-8 sm:px-4">
              <div className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
              <span className="text-xs font-medium text-gray-300 sm:text-sm">Welcome to my universe</span>
            </div>

            <div className="relative mb-6 sm:mb-8">
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                <SparklesText text="Hello" />
                <span className="relative inline-block">
                  I&apos;m
                  <span className="typing-effect gradient-text"> {profile.name}</span>
                </span>
              </h1>
              <div aria-hidden="true" className="absolute left-1/4 top-1/2 -z-10 h-24 w-24 -translate-y-1/2 animate-pulse rounded-full bg-blue-500/20 blur-2xl sm:h-32 sm:w-32" />
            </div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-xl border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-teal-500/10 px-4 py-2 backdrop-blur-sm sm:mb-8 sm:gap-3 sm:rounded-2xl sm:px-6 sm:py-3">
              <span>
                <FlipWords className="text-lg font-medium text-blue-400 sm:text-xl" words={words} />
              </span>
            </div>

            <div className="relative mb-8 max-w-xl sm:mb-12">
              <p className="text-base leading-relaxed text-gray-300/90 sm:text-xl">
                Laravel 12 | Laravel email | Event | QueueJobs <br /> API Validation | API Authentication | Postman
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-teal-400 p-0.5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_2rem_-0.5rem_#60A5FA]"
              >
                <span className="block w-full rounded-[11px] bg-gray-900 px-6 py-3 text-center font-medium text-white transition-all duration-300 group-hover:bg-transparent sm:px-8 sm:py-4">
                  Learn More
                </span>
              </a>
              <a
                href={resume}
                className="group relative inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-gray-800 to-gray-700 p-0.5 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_2rem_-0.5rem_#60A5FA]"
              >
                <span className="block w-full rounded-[11px] border border-gray-700/50 bg-gray-900 px-6 py-3 text-center font-medium text-gray-300 transition-all duration-300 group-hover:text-white sm:px-8 sm:py-4">
                  Get Resume
                </span>
              </a>
            </div>

            {/* Floating badges */}
            <div className="absolute left-[5.5rem] top-[2.3rem] hidden animate-float-slow lg:block">
              <div className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-6 py-2 text-purple-400 backdrop-blur-sm">UI Magic</div>
            </div>
            <div className="absolute right-10 top-20 hidden animate-float lg:block">
              <div className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-6 py-2 text-blue-400 backdrop-blur-sm">Clean Code</div>
            </div>
            <div className="absolute left-[70%] top-[17rem] hidden -translate-x-1/2 animate-float lg:block">
              <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-6 py-2 text-amber-400 backdrop-blur-sm">Innovation</div>
            </div>
          </div>

          {/* Right column: code window */}
          <div className="w-full min-w-0 lg:w-1/2">
            <div className="gradient-border">
              <div className="code-window bg-[#091121]">
                <div className="window-header">
                  <div className="window-dot bg-red-500" />
                  <div className="window-dot bg-yellow-500" />
                  <div className="window-dot bg-green-500" />
                  <span className="ml-2 text-sm text-gray-400">developer.js</span>
                </div>
                <pre className="language-javascript">
                  <code ref={codeRef} className="language-javascript">{code}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-2 left-1/2 hidden -translate-x-1/2 animate-bounce text-sm text-gray-400 hover:text-white lg:block"
        >
          About me
        </a>
      </section>
    </div>
  );
}
