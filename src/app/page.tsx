import Image from "next/image";

export default function Page() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12 space-y-24">

      {/* ================= HOME ================= */}
      <section className="md:flex items-center gap-10 bg-slate-100 p-8 rounded-xl">
        <Image
          src="/dark.jpeg"
          alt="Rimsha Bibi"
          width={180}
          height={180}
          className="rounded-full mx-auto"
        />

        <div className="text-center md:text-left space-y-4">
          <h1 className="text-3xl font-semibold">
            Hi, I’m <span className="text-sky-500">Rimsha Bibi</span>
          </h1>

          <p className="text-lg">
            Frontend & Backend Developer <br />
            I build clean, fast & user-focused web experiences using
            <b> Next.js, TypeScript & Tailwind CSS</b>.
          </p>

          <a
            href="#projects"
            className="inline-block mt-4 px-6 py-2 bg-sky-500 text-white rounded-lg hover:scale-105 transition"
          >
            View My Work
          </a>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="space-y-6">
        <h2 className="text-3xl font-semibold">About Me</h2>
        <p className="max-w-3xl">
          I am a passionate web developer who loves building modern,
          responsive, and elegant websites. I focus on clean code,
          performance, and user experience.
        </p>

        <div>
          <h3 className="text-xl font-medium mb-2">Skills</h3>
          <div className="flex flex-wrap gap-3">
            {[
              "Next.js",
              "TypeScript",
              "React",
              "Tailwind CSS",
              "Node.js",
              "Git & GitHub",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-slate-200 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="space-y-8">
        <h2 className="text-3xl font-semibold">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Personal Portfolio",
              desc: "Modern portfolio built with Next.js & Tailwind CSS",
              tech: "Next.js, Tailwind, TypeScript",
            },
            {
              title: "E-Commerce UI",
              desc: "Clean shopping interface with responsive layout",
              tech: "React, Tailwind",
            },
            {
              title: "Landing Page",
              desc: "Fast and SEO-friendly landing page",
              tech: "Next.js",
            },
          ].map((project) => (
            <div
              key={project.title}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-lg">{project.title}</h3>
              <p className="text-sm mt-2">{project.desc}</p>
              <p className="text-xs mt-3 text-slate-500">{project.tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="space-y-6 max-w-md">
        <h2 className="text-3xl font-semibold">Contact Me</h2>

        <input
          className="w-full p-2 border rounded"
          placeholder="Your Email"
        />
        <textarea
          className="w-full p-2 border rounded"
          placeholder="Your Message"
        />
        <button className="px-4 py-2 bg-sky-500 text-white rounded">
          Send Message
        </button>

        {/* Social Links */}
        <div className="flex gap-6 pt-4 text-sm">
          <a href="https://github.com/yourusername" target="_blank">GitHub</a>
          <a href="https://facebook.com/yourpage" target="_blank">Facebook</a>
          <a href="https://vercel.com" target="_blank">Vercel</a>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="text-center text-sm text-slate-500 pt-10">
        © 2026 Rimsha Bibi — Built with Next.js & Tailwind CSS
      </footer>

    </main>
  );
}
