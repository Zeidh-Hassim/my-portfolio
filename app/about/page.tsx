export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white px-8 py-20">
      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">About Me</h1>
        <p className="text-blue-400 font-mono mb-8">get to know me</p>

        <div className="text-gray-400 text-lg leading-relaxed space-y-4 mb-12">
          <p>
            Hey! I'm [Your Name], a developer from Sri Lanka. I'm passionate 
            about building things on the web and currently learning full-stack 
            development.
          </p>
          <p>
            When I'm not coding, you can find me [something about you — 
            reading, gaming, hiking, whatever].
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-6">Skills</h2>
        <div className="flex flex-wrap gap-3 mb-12">
          {["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"].map((skill) => (
            <span key={skill} className="border border-gray-700 text-gray-300 px-4 py-2 rounded font-mono text-sm">
              {skill}
            </span>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-6">Experience</h2>
        <div className="space-y-6">
          <div className="border-l-2 border-blue-500 pl-6">
            <p className="text-blue-400 font-mono text-sm mb-1">2026 — present</p>
            <h3 className="text-white font-bold text-lg">Learning full-stack development</h3>
            <p className="text-gray-400">Building projects with Next.js, Supabase, and modern web technologies.</p>
          </div>
        </div>

      </div>
    </main>
  )
}