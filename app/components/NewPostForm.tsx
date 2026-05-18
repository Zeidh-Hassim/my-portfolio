"use client"

import { useState } from "react"
import { createClient } from "../lib/supabase-browser"

export default function NewPostForm() {
  const [title, setTitle] = useState("")
  const [slug, setSlug] = useState("")
  const [summary, setSummary] = useState("")
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-")
      .trim()
  }

  function handleTitleChange(value: string) {
    setTitle(value)
    setSlug(generateSlug(value))
  }

  async function handleSubmit() {
    setLoading(true)
    setError("")
    setSuccess(false)

    const supabase = createClient()

    const { error } = await supabase.from("posts").insert({
      title,
      slug,
      summary,
      content,
      published_at: new Date().toISOString().split("T")[0],
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setTitle("")
    setSlug("")
    setSummary("")
    setContent("")
    setSuccess(true)
    setLoading(false)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">New Post</h2>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-400 block mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400 block mb-1">Slug</label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
          <p className="text-gray-600 text-xs mt-1">Auto-generated from title. This becomes the URL.</p>
        </div>

        <div>
          <label className="text-sm text-gray-400 block mb-1">Summary</label>
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400 block mb-1">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
            className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}
        {success && <p className="text-green-400 text-sm">Post published successfully!</p>}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white py-3 rounded font-medium transition-colors"
        >
          {loading ? "Publishing..." : "Publish post"}
        </button>
      </div>
    </div>
  )
}