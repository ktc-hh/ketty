import ProjectSearch from "@/components/ProjectSearch";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main style={{ padding: "30px" }}>
      <h1>My Projects</h1>
      <p>Here are a few projects I have worked on or planned.</p>

      <ProjectSearch projects={projects} />
    </main>
  );
}
