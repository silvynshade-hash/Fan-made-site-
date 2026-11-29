import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <aside className="w-60 border-r border-red-900/40 bg-zinc-950 p-6">
        <h2 className="text-xl font-black text-red-600">Admin</h2>
        <nav className="mt-8 flex flex-col gap-3">
          <Link href="/admin" className="text-zinc-300 hover:text-red-400">
            Dashboard
          </Link>
          <Link href="/admin/characters" className="text-zinc-300 hover:text-red-400">
            Characters
          </Link>
          <Link href="/admin/settings" className="text-zinc-300 hover:text-red-400">
            Settings
          </Link>
          <form action="/api/admin/logout" method="post" className="mt-6">
            <button className="text-sm text-red-400 hover:text-red-300">
              Logout
            </button>
          </form>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
