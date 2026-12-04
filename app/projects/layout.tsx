export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section>
      <header style={{ padding: "12px 30px", background: "#f4f4f4" }}>
        <h2>Project Workshop</h2>
      </header>
      {children}
    </section>
  );
}