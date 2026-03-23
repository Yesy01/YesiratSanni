"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { ProjectCategory, ProjectSummary } from "@/data/projects";

type ProjectsDirectoryProps = {
  projects: ProjectSummary[];
};

type ViewMode = "grid" | "list";

const filters: Array<{ label: string; value: ProjectCategory | "All" }> = [
  { label: "All", value: "All" },
  { label: "Systems", value: "Systems" },
  { label: "Blockchain", value: "Blockchain / Cryptography" },
  { label: "Data / ML", value: "Data / ML / Analytics" },
  { label: "Web Apps", value: "Web Apps / Frontend" },
  { label: "Practice", value: "Practice / Experiments / Foundations" },
];

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section className="section">
      <div className="section-shell projects-directory">
        <div className="directory-toolbar">
          <div>
            <p className="section-eyebrow">Browse</p>
            <h2 className="directory-title">Curated work, not a repo dump.</h2>
          </div>
          <div className="directory-state">
            <p className="mono-label">{visibleProjects.length} selected</p>
            <div className="view-toggle" aria-label="Project view mode">
              <button
                type="button"
                className={`chip-button${viewMode === "grid" ? " is-active" : ""}`}
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
              >
                Grid
              </button>
              <button
                type="button"
                className={`chip-button${viewMode === "list" ? " is-active" : ""}`}
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
              >
                List
              </button>
            </div>
          </div>
        </div>

        <div className="filter-row" aria-label="Project filters">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`chip-button${filter === item.value ? " is-active" : ""}`}
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={viewMode === "grid" ? "projects-grid" : "projects-list"}>
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} mode={viewMode} />
          ))}
        </div>
      </div>
    </section>
  );
}
