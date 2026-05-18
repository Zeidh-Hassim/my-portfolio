import { supabase } from "../../lib/supabase"

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error || !post) {
    return (
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p className="text-gray-400">Post not found.</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white px-8 py-20">
      <div className="max-w-2xl mx-auto">

        <a href="/blog" className="text-blue-400 font-mono text-sm hover:text-blue-300 transition-colors mb-8 block">
          ← back to blog
        </a>

        <p className="text-gray-500 font-mono text-sm mb-4">{post.published_at}</p>
        <h1 className="text-4xl font-bold mb-8">{post.title}</h1>
        <p className="text-gray-400 text-lg leading-relaxed">{post.content}</p>

      </div>
    </main>
  )
}