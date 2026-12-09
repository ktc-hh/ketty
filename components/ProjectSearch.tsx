"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const filteredProjects = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();

    if (!searchTerm) return projects;

    return projects.filter((project) =>
      `${project.name} ${project.description}`
        .toLocaleLowerCase()
        .includes(searchTerm),
    );
  }, [projects, query]);

  return (
    <>
      <label htmlFor="project-search" className="search-label">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        placeholder="Search by project name or description"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="search-input"
      />
      <p className="search-count" aria-live="polite">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {filteredProjects.length > 0 ? (
        <ul className="project-list">
          {filteredProjects.map((project) => (
            <li className="project-list-item" key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="project-link">
                {project.name}
              </Link>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-results" role="status">
          No projects found. Try a different search.
        </p>
      )}
    </>
  );
}