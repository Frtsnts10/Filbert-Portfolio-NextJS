"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Briefcase, Clock, GraduationCap, MapPin, School, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ContactCard from "@/components/bento/ContactCard";
import { usePortfolio } from "@/components/bento/PortfolioProvider";
import SpotlightCard from "@/components/bento/SpotlightCard";
import { activities, aboutIntro, bio, education, experience, Role, thesisRepoPrefix } from "@/data/portfolio";
import { projectTitle } from "@/lib/format";

const FULL = "md:col-span-6 lg:col-span-12";

function SectionHeading({ id, title, hint }: { id: string; title: string; hint: string }) {
  return (
    <div className={`pt-6 ${FULL}`}>
      <h2 id={id} className="text-2xl font-semibold sm:text-3xl">
        {title}
      </h2>
      <p className="mt-1 text-sm text-muted">{hint}</p>
    </div>
  );
}

function ComingSoon({ icon: Icon, title, text }: { icon: typeof School; title: string; text: string }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 rounded-xl border border-dashed border-line p-6">
      <Icon size={22} className="text-muted" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      <span className="w-fit rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted">Coming soon</span>
    </div>
  );
}

function RoleCard({ role }: { role: Role }) {
  const current = /present/i.test(role.period);
  return (
    <SpotlightCard as="article" className="flex flex-col gap-3 p-6 md:col-span-3 lg:col-span-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock size={12} aria-hidden="true" />
          {role.period}
        </span>
        <span className="rounded-full border border-line px-2 py-0.5">{role.type}</span>
        {current && (
          <span className="inline-flex items-center gap-1.5 text-emerald">
            <span className="pulse-dot" aria-hidden="true" /> Current
          </span>
        )}
      </div>
      <div>
        <h3 className="text-lg font-semibold leading-snug">{role.position}</h3>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          {role.company}
          <span className="inline-flex items-center gap-1 text-xs">
            <MapPin size={11} aria-hidden="true" /> {role.location}
          </span>
        </p>
      </div>
      <p className="text-sm leading-relaxed text-muted">{role.description}</p>
      <ul className="mt-auto space-y-1.5 border-t border-line pt-3">
        {role.achievements.map((a) => (
          <li key={a} className="flex gap-2 text-sm">
            <span className="text-accent" aria-hidden="true">
              →
            </span>
            {a}
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

export default function AboutContent() {
  const { projects, openProject } = usePortfolio();
  const thesis = projects.find((p) => p.name.toLowerCase().startsWith(thesisRepoPrefix));
  const { school, university } = education;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
      <div className={FULL}>
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={14} aria-hidden="true" /> Back to home
        </Link>
      </div>

      {/* Intro */}
      <SpotlightCard as="section" aria-labelledby="about-title" className="p-6 sm:p-10 md:col-span-6 lg:col-span-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">About me</p>
        <h1 id="about-title" className="mt-3 text-3xl font-semibold leading-[1.1] sm:text-5xl">
          Hi, I&apos;m {bio.name}.
        </h1>
        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
          {aboutIntro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="mt-7 flex flex-wrap gap-2 font-mono text-xs" aria-label="Quick facts">
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5">
            <Briefcase size={12} aria-hidden="true" /> {bio.role}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5">
            <MapPin size={12} aria-hidden="true" /> {bio.location}
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5">
            <GraduationCap size={12} aria-hidden="true" /> {university.major}, {university.status}
          </li>
        </ul>
      </SpotlightCard>

      {/* Portrait */}
      <SpotlightCard as="figure" className="overflow-hidden md:col-span-6 lg:col-span-4">
        <Image src="/assets/user1.jpg" alt={`Portrait of ${bio.name}`} width={640} height={640} priority className="h-full min-h-72 w-full object-cover" />
      </SpotlightCard>

      {/* Education */}
      <SectionHeading id="education-title" title="Education" hint="Where I studied." />

      <SpotlightCard as="article" aria-label="School" className="p-6 md:col-span-3 lg:col-span-6">
        {school ? (
          <div className="flex h-full flex-col gap-2">
            <School size={22} className="text-accent" aria-hidden="true" />
            <p className="font-mono text-xs text-muted">{school.years}</p>
            <h3 className="text-xl font-semibold">{school.name}</h3>
            {school.program && <p className="text-sm text-muted">{school.program}</p>}
            {school.note && <p className="mt-1 text-sm leading-relaxed text-muted">{school.note}</p>}
          </div>
        ) : (
          <ComingSoon icon={School} title="School" text="My high school background will be added here." />
        )}
      </SpotlightCard>

      <SpotlightCard as="article" aria-label="University" className="p-6 md:col-span-3 lg:col-span-6">
        <div className="flex h-full flex-col gap-2">
          <GraduationCap size={22} className="text-accent" aria-hidden="true" />
          <p className="font-mono text-xs text-muted">{university.years ?? "University"}</p>
          <h3 className="text-xl font-semibold">{university.name}</h3>
          <p className="text-sm text-muted">{university.major}</p>
          <p className="mt-auto inline-flex w-fit items-center gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" /> {university.status}
          </p>
        </div>
      </SpotlightCard>

      {/* Thesis */}
      <SpotlightCard as="article" aria-label="Final project" className="flex flex-col gap-4 p-6 sm:p-8 md:col-span-6 lg:col-span-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Final project (thesis)</p>
          <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{thesis ? projectTitle(thesis.name) : "Thesis project"}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            {thesis?.description ?? "My thesis project lives on GitHub, together with the rest of my work."}
          </p>
        </div>
        <div className="flex flex-shrink-0 flex-wrap gap-3">
          {thesis && (
            <button
              type="button"
              onClick={() => openProject(thesis.name)}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line bg-surface-2 px-4 text-sm font-medium transition-colors hover:border-line-hover"
            >
              Details <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          )}
          <a
            href={thesis?.url ?? "https://github.com/Frtsnts10?tab=repositories"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 text-sm font-medium transition-colors hover:border-line-hover"
          >
            <FaGithub size={15} aria-hidden="true" /> {thesis ? "View on GitHub" : "Browse repositories"}
          </a>
        </div>
      </SpotlightCard>

      {/* Work */}
      <SectionHeading id="work-title" title="Work & internships" hint="Where I have worked, newest first." />
      {experience.map((role) => (
        <RoleCard key={role.id} role={role} />
      ))}

      {/* Activities */}
      <SectionHeading id="activities-title" title="Activities" hint="Organizations, communities and things I do outside work." />
      {activities.length === 0 ? (
        <SpotlightCard as="section" aria-labelledby="activities-title" className={`p-6 ${FULL}`}>
          <ComingSoon icon={Sparkles} title="Activities" text="Organizations, competitions, communities and hobbies will be added here." />
        </SpotlightCard>
      ) : (
        activities.map((a) => (
          <SpotlightCard key={a.title} as="article" className="flex flex-col gap-2 p-6 md:col-span-3 lg:col-span-6">
            <p className="font-mono text-xs text-muted">{a.period}</p>
            <h3 className="text-lg font-semibold">{a.title}</h3>
            <p className="text-sm text-muted">{a.role}</p>
            <p className="text-sm leading-relaxed text-muted">{a.description}</p>
          </SpotlightCard>
        ))
      )}

      <ContactCard />
    </div>
  );
}
