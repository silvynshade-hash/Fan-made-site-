"use client";

import { useRouter } from "next/navigation";

export default function DeleteCharacterButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this character?")) return;
    const res = await fetch(`/api/admin/characters/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.refresh();
    } else {
      alert("Failed to delete");
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="rounded-lg bg-red-700 px-3 py-1 text-xs font-semibold text-white transition hover:bg-red-600"
    >
      Delete
    </button>
  );
}
