import { createClient } from "../lib/supabase-server"
import { redirect } from "next/navigation"
import NewPostForm from "../components/NewPostForm"

export default async function AdminPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white px-8 py-20">
      <div className="max-w-2xl mx-auto">

        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin</h1>
            <p className="text-gray-400 font-mono text-sm">{user.email}</p>
          </div>
          <a
            href="/api/logout"
            className="text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 px-4 py-2 rounded transition-colors text-sm">
            Sign out
          </a>
        </div>

        <NewPostForm />

      </div>
    </main>
  )
}