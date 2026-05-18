import { supabase } from "../lib/supabase"

export default async function BlogPage() {
  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .order("published_at", { ascending: false })

  if (error) {
    console.error(error)
    return <p className="text-red-400 p-8">Failed to load posts.</p>
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white px-8 py-20">
      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">Blog</h1>
        <p className="text-blue-400 font-mono mb-12">thoughts & learnings</p>

        <div className="space-y-8">
          {posts?.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block border border-gray-800 rounded-lg p-6 hover:border-blue-500 transition-colors group"
            >
              <p className="text-gray-500 font-mono text-sm mb-2">{post.published_at}</p>
              <h2 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                {post.title}
              </h2>
              <p className="text-gray-400">{post.summary}</p>
            </a>
          ))}
        </div>

      </div>
    </main>
  )
}