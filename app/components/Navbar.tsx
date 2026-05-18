export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800">
      <span className="text-white font-bold text-lg">MyPortfolio</span>
      <div className="flex gap-6">
        <a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a>
        <a href="/about" className="text-gray-400 hover:text-white transition-colors">About</a>
        <a href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</a>
      </div>
    </nav>
  )
}