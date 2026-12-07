import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("This project page is broken on purpose for the demo.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // Demo delay: pause for two seconds so the loading screen can be seen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main style={{ padding: "30px" }}>
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      <FavoriteButton />
      <Link href="/projects">Back to projects</Link>
    </main>
  );
}