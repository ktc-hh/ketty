"use client";

type ProjectsErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function ProjectsError({
  error,
  retry,
}: ProjectsErrorProps) {
  return (
    <main style={{ padding: "30px" }}>
      <h1>We hit a project error</h1>
      <p>{error.message}</p>
      <button onClick={() => retry()}>Try again</button>
    </main>
  );
}