import React from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";

import { Button } from "../components/Button";
import { NicheImage } from "../components/NicheImage";
import { SectionHeading } from "../components/SectionHeading";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function ProjectsSection({ niche = "roofer", config }: { niche?: string; config?: NicheConfig }) {
  const resolvedConfig = config ?? getNicheConfig("roofer");
  const projects = resolvedConfig.projects;
  return (
    <section id="projects" className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="Onze Projecten" center>
          Case studies
        </SectionHeading>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-200 bg-white"
            >
              <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                <NicheImage
                  niche={niche}
                  src={project.img}
                  alt={project.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>

              <div className="p-6">
                <h4 className="text-slate-900 text-xl font-extrabold leading-snug">{project.title}</h4>
                <p className="text-slate-600 font-semibold flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-[var(--c1)]" /> {project.loc}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-[var(--c1)]" />
                    <span className="font-semibold">{project.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[var(--c1)]" />
                    <span className="font-semibold">{project.duration}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center rounded-full bg-slate-50 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button as="a" href="/projects" variant="outline">
            Bekijk alle case studies
          </Button>
        </div>
      </div>
    </section>
  );
}
