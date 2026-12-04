import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main style={{ padding: "30px" }}>
      <h1>My Projects</h1>
      <p>Here are a few projects I have worked on or planned.</p>

      <ul>
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>{project.name}</Link>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
