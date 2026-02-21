"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
  DiJava,
  DiPython,
  DiMysql,
  DiJavascript,
  DiHtml5,
  DiCss3,
  DiPhp,
  DiDotnet,
  DiPostgresql,
  DiAws,
} from "react-icons/di";
import { SiCplusplus, SiR, SiSharp, SiTensorflow, SiPytorch, SiReact, SiNextdotjs } from "react-icons/si";
import { FaCloud } from "react-icons/fa";
import type { IconType } from "react-icons";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
];

const technologies: { name: string; Icon?: IconType; Icons?: IconType[] }[] = [
  { name: "Java", Icon: DiJava },
  { name: "Python", Icon: DiPython },
  { name: "C/C++", Icon: SiCplusplus },
  { name: "SQL", Icon: DiPostgresql },
  { name: "MySQL", Icon: DiMysql },
  { name: "JavaScript", Icon: DiJavascript },
  { name: "HTML/CSS", Icons: [DiHtml5, DiCss3] },
  { name: "R", Icon: SiR },
  { name: "C#", Icon: SiSharp },
  { name: "PHP", Icon: DiPhp },
  { name: "VB.NET", Icon: DiDotnet },
  { name: "AWS", Icon: DiAws },
  { name: "Azure", Icon: FaCloud },
  { name: "TensorFlow", Icon: SiTensorflow },
  { name: "PyTorch", Icon: SiPytorch },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
];

const experience = [
  {
    company: "Morrow Energy",
    location: "Midland, TX",
    role: "Software Engineer",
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
  {
    name: "MIT Sloan - Artificial Intelligence: Implications for Business Strategy",
    id: "MIT Sloan",
    validation: "AI Strategy",
    date: "October 2024",
  },
];

const TYPING_TEXT = "Hi, Phil here.";
const TYPING_DELAY_MS = 80;

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (typedText.length < TYPING_TEXT.length) {
      const t = setTimeout(() => {
        setTypedText(TYPING_TEXT.slice(0, typedText.length + 1));
      }, TYPING_DELAY_MS);
      return () => clearTimeout(t);
    }
  }, [typedText]);

  return (
    <div className="min-h-screen bg-[#0d1117] text-zinc-100">
      {/* Navbar */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-800/50 bg-[#0d1117]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: name + nav links */}
          <div className="flex items-center gap-8">
            <a href="#" className="font-mono text-lg font-semibold text-white">
              Phillip Gibson
            </a>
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
          </div>

          {/* Right: LinkedIn + Say hi */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://www.linkedin.com/in/phillip-gibson-100688116/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
              aria-label="LinkedIn"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="mailto:pgibsoncs@gmail.com"
              className="rounded-md bg-cyan-500 px-3 py-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-400"
            >
              Say Hi!
            </a>
          </div>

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
                href="https://www.linkedin.com/in/phillip-gibson-100688116/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                aria-label="LinkedIn"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="mailto:pgibsoncs@gmail.com"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md bg-cyan-500 px-3 py-1.5 text-center text-sm font-semibold text-zinc-950"
              >
                Say Hi!
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-32 pb-16 sm:px-6 sm:pt-40 sm:pb-24 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(6,182,212,0.1),transparent)]" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 sm:flex-row sm:items-start">
          <div className="shrink-0">
            <Image
              src="/phil.png"
              alt="Phillip Gibson"
              width={200}
              height={200}
              className="rounded-lg object-cover ring-1 ring-cyan-500/20"
              priority
            />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
              <span className="text-cyan-400/80">&gt;</span>{" "}
              {typedText}
              <span
                className="inline-block h-[0.9em] w-0.5 shrink-0 bg-cyan-400 align-middle"
                style={{ animation: "cursor-blink 1s step-end infinite" }}
                aria-hidden
              />
            </h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400 sm:text-xl">
            I&apos;m a software engineer based in Midland, Texas. I build scalable systems and in-house software that drives real impact—from an ERP that&apos;s processed over $100M to field programs used by 10+ companies nationally.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="mailto:pgibsoncs@gmail.com"
              className="text-cyan-400 transition-colors hover:text-cyan-300"
            >
              Say Hi!
            </a>
            <a
              href="https://www.linkedin.com/in/phillip-gibson-100688116/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
              aria-label="LinkedIn"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="/Phillip_Gibson_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition-colors hover:text-cyan-400"
            >
              Resume
            </a>
          </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-zinc-800/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-mono text-sm font-medium text-cyan-400/90">
            // about me
          </h2>
          <div className="mt-6 space-y-6 text-zinc-300">
            <p className="leading-relaxed">
              I&apos;m currently a Software Engineer at{" "}
              <a href="https://www.morrowenergy.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">Morrow Energy</a>
              , where I develop and maintain scalable software across the company. Previously, I was a Software Engineer at{" "}
              <a href="https://www.caci.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">CACI</a>
              , working on defense systems. I hold a Master of Computer Science and Bachelor of Science in Computer Science (Minor in Chemistry) from{" "}
              <a href="https://www.utpb.edu" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">University of Texas of the Permian Basin</a>.
            </p>
            <p className="leading-relaxed">
              Here are some technologies I work with:
            </p>
            <ul className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <li
                  key={tech.name}
                  className="flex items-center gap-2 rounded border border-zinc-700/60 bg-zinc-900/50 px-3 py-1.5 font-mono text-sm text-zinc-300"
                >
                  {tech.Icons ? (
                    <span className="flex shrink-0 gap-0.5">
                      {tech.Icons.map((Icon, i) => (
                        <Icon key={i} className="size-4" aria-hidden />
                      ))}
                    </span>
                  ) : tech.Icon ? (
                    <tech.Icon className="size-4 shrink-0" aria-hidden />
                  ) : null}
                  <span>{tech.name}</span>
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
          <h2 className="font-mono text-sm font-medium text-cyan-400/90">
            // experience
          </h2>
          <div className="mt-8 space-y-12">
            {experience.map((job, i) => (
              <div key={i} className="group">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-semibold text-white">{job.company}</h3>
                  <span className="text-sm text-zinc-500">{job.period}</span>
                </div>
                <p className="mt-1 font-mono text-sm text-cyan-400">{job.role} · {job.location}</p>
                <ul className="mt-4 space-y-2">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-zinc-400">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-500" />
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
          <h2 className="font-mono text-sm font-medium text-cyan-400/90">
            // projects
          </h2>
          <div className="mt-8 space-y-10">
            {projects.map((project, i) => (
              <div key={i} className="rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-6 transition-colors hover:border-cyan-500/20">
                <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                <p className="mt-2 leading-relaxed text-zinc-400">{project.description}</p>
                <p className="mt-4 font-mono text-xs text-cyan-400/90">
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
          <h2 className="font-mono text-sm font-medium text-cyan-400/90">
            // certifications
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="flex flex-col rounded-lg border border-zinc-800/50 bg-zinc-900/30 p-5 transition-colors hover:border-cyan-500/20"
              >
                <h3 className="font-semibold text-white">{cert.name}</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  {cert.id} · Validation: {cert.validation}
                </p>
                <p className="mt-2 font-mono text-sm text-cyan-400/90">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <a
              href="mailto:pgibsoncs@gmail.com"
              className="text-sm text-zinc-500 transition-colors hover:text-cyan-400"
            >
              pgibsoncs@gmail.com
            </a>
            <a
              href="tel:+14322128238"
              className="text-sm text-zinc-500 transition-colors hover:text-cyan-400"
            >
              432-212-8238
            </a>
            <a
              href="https://www.linkedin.com/in/phillip-gibson-100688116/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 transition-colors hover:text-cyan-400"
            >
              LinkedIn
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
