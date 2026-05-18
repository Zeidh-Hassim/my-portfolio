export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-8">
      
      <div className="max-w-2xl w-full">
        
        <p className="text-blue-400 font-mono mb-4">Hi, my name is</p>
        
        <h1 className="text-6xl font-bold mb-4">
          Mohamed Zeidh Hassim
        </h1>
        
        <h2 className="text-4xl font-bold text-gray-400 mb-6">
          I build things for the web.
        </h2>
        
        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          I'm a developer based in Sri Lanka, learning to build 
          full-stack web applications. This is my portfolio and blog.
        </p>
        
        <div className="flex gap-4">
          <a 
            href="/about"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded transition-colors font-medium"
          >
            About me
          </a>
          <a 
            href="/blog"
            className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-6 py-3 rounded transition-colors font-medium"
          >
            Read my blog
          </a>
        </div>

      </div>
    </main>
  )
}