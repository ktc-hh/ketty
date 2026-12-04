
import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "30px" }}>
      <h1>Hello, my name is Keicth Martin C. Alilin</h1>

      <p>
        I am a BSIT student from Bohol, Philippines.
        I am passionate about learning technology and developing websites.
      </p>

      <Link href="/projects">See my projects</Link>
    </main>
  );
}
