import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main style={{ padding: "30px" }}>
      <h1>Project not found</h1>
      <p>Sorry, we couldn’t find that project.</p>
      <Link href="/">Go back home</Link>
    </main>
  );
}