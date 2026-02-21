"use client";

import { useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
];

const technologies = [
  "Java",
  "Python",
  "C/C++",
  "SQL",
  "MySQL",
  "JavaScript",
  "HTML/CSS",
  "R",
  "C#",
  "PHP",
  "VB.NET",
];

const experience = [
  {
    company: "Morrow Energy",
    location: "Midland, TX",
    role: "Application Developer",
    period: "Feb 2017 – Present",
    bullets: [
      "Develop and maintain scalable, dynamic code for use by all aspects of company",
      "Created and maintained in-house ERP system (ATLAS) which has processed over $100 million to date",
      "Created and maintained field program (Origin) used by 10+ renewable gas companies nationally",
      "Responsible for all issues relating to network, hardware, and software systems",
      "Developed and maintained API connections for seamless data flow and real-time updates within the VMS platform",
    ],
  },
  {
    company: "CACI",
    location: "Lawton, OK",
    role: "Software Engineer I",
    period: "Jul 2016 – Jan 2017",
    bullets: [
      "Used CACI's standard policies and procedures for identification, storage, and distribution of software documentation per DoD Standards and Army Regulations",
      "Involved with inspecting and modifying test plans for the Advanced Field Artillery Tactical Data System (AFATDS)",
    ],
  },
];

const projects = [
  {
    name: "Covid 19 Dashboard",
    description: "Captured Covid data from ECDC using HTTP copy activities in Azure. Stored data in ADL Gen 2, used data flows to store in Azure SQL. Built Power BI dashboard for visualization. Databricks for data transformation.",
    tech: "Azure Data Factory, Databricks, Azure Data Lake, ETL",
  },
  {
    name: "Vacuum Monitoring System (VMS)",
    description: "Developed system to monitor metrics such as oxygen, methane, vacuum in the wellfield. Integrated WeatherAPI for barometric pressure and temperature. Used Inficon Gas Chromatograph API for machine status and metrics.",
    tech: "Java, MySQL, WeatherAPI, InficonAPI",
  },
  {
    name: "ATLAS",
    description: "Purchase Order system developed with Accounting, Engineering, Receiving, and Project Management. Used to create POs, track inventory, cost, and labor associated with projects.",
    tech: "VB.NET, MySQL",
  },
  {
    name: "Morrow Apex",
    description: "Web portal operations dashboard to display data captured from plants.",
    tech: "HTML, CSS, JavaScript, MySQL, Highcharts, AJAX",
  },
  {
    name: "Origin",
    description: "Software for field techs to balance wells. Works with serial USB GPS device to pull and set well information. Uses InficonAPI to process gas composition data.",
    tech: "VB.NET, MySQL, InficonAPI",
  },
  {
    name: "Navi",
    description: "Discord bot in Python. When user types !funfact, uses API call to return a fun fact.",
    tech: "Python, Flask, Replit, FactsAPI",
  },
  {
    name: "AFATDS",
    description: "System providing fully automated support for planning, coordinating, controlling and executing fires and effects: mortars, field artillery, rockets, missiles, close air support, attack aviation, naval surface fire-support.",
    tech: "Java, ADA, Python, C++",
  },
];

const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    id: "CLF-C01",
    validation: "22FJ9KXK81FE19W1",
    date: "July 2023",
  },
  {
    name: "AWS Certified Solutions Architect",
    id: "SSA-03",
    validation: "LWMGJS2C8JEQ1P54",
    date: "August 2023",
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Navbar */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="text-lg font-semibold text-white">
            Phillip Gibson
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="mailto:pgibsoncs@gmail.com"
            className="hidden rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 md:inline-block"
          >
            Say hi!
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t border-zinc-800 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-zinc-400 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="mailto:pgibsoncs@gmail.com"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-emerald-500 px-4 py-2 text-center text-sm font-semibold text-zinc-950"
              >
                Say hi!
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-32 pb-16 sm:px-6 sm:pt-40 sm:pb-24 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]" />
        <div className="relative mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            hi, phil here.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400 sm:text-xl">
            I&apos;m a software engineer based in Midland, Texas. I build scalable systems and in-house software that drives real impact—from an ERP that&apos;s processed over $100M to field programs used by 10+ companies nationally.
          </p>
          <a
            href="mailto:pgibsoncs@gmail.com"
            className="mt-8 inline-block text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Say hi!
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-zinc-800/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            / about me
          </h2>
          <div className="mt-6 space-y-6 text-zinc-300">
            <p className="leading-relaxed">
              I&apos;m currently an Application Developer at{" "}
              <a href="https://www.morrowenergy.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">Morrow Energy</a>
              , where I develop and maintain scalable software across the company. Previously, I was a Software Engineer at{" "}
              <a href="https://www.caci.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">CACI</a>
              , working on defense systems. I hold a Master of Computer Science and Bachelor of Science in Computer Science (Minor in Chemistry) from{" "}
              <a href="https://www.utpb.edu" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">University of Texas of the Permian Basin</a>.
            </p>
            <p className="leading-relaxed">
              Here are some technologies I work with:
            </p>
            <ul className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-zinc-800/80 px-3 py-1.5 text-sm text-zinc-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <p className="leading-relaxed">
              I&apos;m AWS certified (Cloud Practitioner & Solutions Architect) and comfortable across the stack—cloud infrastructure, APIs, data pipelines, and full-stack development.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-zinc-800/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            / experience
          </h2>
          <div className="mt-8 space-y-12">
            {experience.map((job, i) => (
              <div key={i} className="group">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-semibold text-white">{job.company}</h3>
                  <span className="text-sm text-zinc-500">{job.period}</span>
                </div>
                <p className="mt-1 text-emerald-400">{job.role} · {job.location}</p>
                <ul className="mt-4 space-y-2">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-zinc-400">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-zinc-800/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            / projects
          </h2>
          <div className="mt-8 space-y-10">
            {projects.map((project, i) => (
              <div key={i} className="rounded-xl border border-zinc-800/50 bg-zinc-900/20 p-6 transition-colors hover:border-zinc-700/50">
                <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                <p className="mt-2 leading-relaxed text-zinc-400">{project.description}</p>
                <p className="mt-4 text-sm font-medium uppercase tracking-wider text-emerald-400/90">
                  {project.tech}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="border-t border-zinc-800/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            / certifications
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex flex-col rounded-xl border border-zinc-800/50 bg-zinc-900/20 p-5"
              >
                <h3 className="font-semibold text-white">{cert.name}</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  {cert.id} · Validation: {cert.validation}
                </p>
                <p className="mt-2 text-sm text-emerald-400/90">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <a
                href="mailto:pgibsoncs@gmail.com"
                className="text-sm text-zinc-500 transition-colors hover:text-emerald-400"
              >
                pgibsoncs@gmail.com
              </a>
              <a
                href="tel:+14322128238"
                className="text-sm text-zinc-500 transition-colors hover:text-emerald-400"
              >
                432-212-8238
              </a>
            </div>
            <a
              href="/Phillip_Gibson_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
            >
              Download Resume
            </a>
          </div>
          <p className="mt-8 text-center text-sm text-zinc-600">
            Built and designed by Phillip Gibson. All rights reserved. © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
