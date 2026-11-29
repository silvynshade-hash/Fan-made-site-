"use client";

import { useState, useCallback, useEffect } from "react";
import DeleteCharacterButton from "@/components/DeleteCharacterButton";

function ImageUploadField({
  label,
  name,
  currentValue,
  onChange,
}: {
  label: string;
  name: string;
  currentValue?: string;
  onChange: (name: string, value: string | File | null) => void;
}) {
  const [preview, setPreview] = useState<string | null>(currentValue ?? null);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] ?? null;
    setFile(selectedFile);
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreview(url);
      onChange(name, selectedFile);
    } else {
      setPreview(currentValue ?? null);
      onChange(name, null);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
        {label}
      </label>
      <div className="flex items-center gap-3">
        <input
          type="file"
          name={name}
          accept="image/*"
          onChange={handleFileChange}
          className="text-sm"
        />
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt={label}
              className="w-16 h-16 rounded-lg object-cover border border-red-900/40"
            />
            {file && (
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setPreview(currentValue ?? null);
                  onChange(name, null);
                }}
                className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full hover:bg-red-500"
              >
                ×
              </button>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

type Character = {
  id: string;
  name: string;
  slug: string;
  intro?: string;
  image?: string;
  image1?: string;
  image2?: string;
  image3?: string;
  status: "draft" | "published";
};

function CharacterList({ onEdit }: { onEdit: (c: Character) => void }) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/admin/characters")
      .then((res) => res.json())
      .then((list) => {
        setCharacters(list);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return <p className="mt-8 text-zinc-500">Loading...</p>;
  }

  return (
    <ul className="mt-8 space-y-4">
      {characters.map((c) => (
        <li
          key={c.id}
          className="flex items-center gap-4 rounded-xl border border-red-900/40 bg-zinc-950 p-4"
        >
          {c.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.image} alt={c.name} className="h-16 w-12 rounded object-cover" />
          )}
          <div className="flex-1">
            <p className="font-bold text-red-400">{c.name}</p>
            <p className="text-xs text-zinc-500">{c.slug}</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs ${
              c.status === "published"
                ? "bg-red-600 text-white"
                : "bg-zinc-800 text-zinc-300"
            }`}
          >
            {c.status}
          </span>
          <button
            type="button"
            onClick={() => onEdit(c)}
            className="rounded-lg bg-zinc-800 px-3 py-1 text-xs font-semibold hover:bg-zinc-700"
          >
            Edit
          </button>
          <DeleteCharacterButton id={c.id} />
        </li>
      ))}
      {characters.length === 0 && (
        <li className="text-zinc-500">No characters yet.</li>
      )}
    </ul>
  );
}

export default function AdminCharactersPage() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    slug: string;
    intro: string;
    status: string;
    image: File | null;
    image1: File | null;
    image2: File | null;
    image3: File | null;
  }>({
    name: "",
    slug: "",
    intro: "",
    status: "draft",
    image: null,
    image1: null,
    image2: null,
    image3: null,
  });
  const [currentImages, setCurrentImages] = useState<{
    image?: string;
    image1?: string;
    image2?: string;
    image3?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [listKey, setListKey] = useState(0);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleFileChange = useCallback(
    (name: string, value: string | File | null) => {
      setFormData((prev) => ({ ...prev, [name]: value as File | null }));
    },
    []
  );

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: "",
      slug: "",
      intro: "",
      status: "draft",
      image: null,
      image1: null,
      image2: null,
      image3: null,
    });
    setCurrentImages({});
    setMessage(null);
  };

  const handleEdit = (c: Character) => {
    setEditingId(c.id);
    setFormData({
      name: c.name,
      slug: c.slug,
      intro: c.intro ?? "",
      status: c.status,
      image: null,
      image1: null,
      image2: null,
      image3: null,
    });
    setCurrentImages({
      image: c.image,
      image1: c.image1,
      image2: c.image2,
      image3: c.image3,
    });
    setMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setMessage(null);

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("slug", formData.slug);
    payload.append("intro", formData.intro);
    payload.append("status", formData.status);

    if (formData.image) payload.append("image", formData.image);
    if (formData.image1) payload.append("image1", formData.image1);
    if (formData.image2) payload.append("image2", formData.image2);
    if (formData.image3) payload.append("image3", formData.image3);

    const url = editingId
      ? `/api/admin/characters/${editingId}`
      : "/api/admin/characters";
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        body: payload,
        credentials: "include",
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data?.success || data?.ok)) {
        setMessage(editingId ? "Character updated successfully." : "Character created successfully.");
        resetForm();
        setListKey((k) => k + 1);
      } else {
        setMessage(data?.error || "Failed to save character");
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error saving character";
      setMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-black text-red-600">Characters</h1>
      <p className="mt-2 text-sm text-zinc-400">
        Add, edit, and delete characters. Data stored locally in data/characters.json.
      </p>

      {message && (
        <div className="mt-4 rounded-lg border border-red-900/40 bg-zinc-950 px-4 py-2 text-sm text-zinc-200">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        className="mt-8 grid gap-4 rounded-2xl border border-red-900/40 bg-zinc-950 p-6"
      >
        <h2 className="text-lg font-bold text-red-400">
          {editingId ? "Edit Character" : "Add Character"}
        </h2>
        <input
          name="name"
          placeholder="Character name"
          required
          value={formData.name}
          className="rounded-lg border border-red-900/40 bg-black px-4 py-2"
          onChange={handleInputChange}
        />
        <input
          name="slug"
          placeholder="Slug"
          required
          value={formData.slug}
          className="rounded-lg border border-red-900/40 bg-black px-4 py-2"
          onChange={handleInputChange}
        />
        <textarea
          name="intro"
          placeholder="Short introduction"
          value={formData.intro}
          className="rounded-lg border border-red-900/40 bg-black px-4 py-2"
          onChange={handleInputChange}
        />
        <select
          name="status"
          value={formData.status}
          className="rounded-lg border border-red-900/40 bg-black px-4 py-2"
          onChange={handleInputChange}
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ImageUploadField
            label="Main Image"
            name="image"
            currentValue={currentImages.image}
            onChange={handleFileChange}
          />
          <ImageUploadField
            label="Image 1"
            name="image1"
            currentValue={currentImages.image1}
            onChange={handleFileChange}
          />
          <ImageUploadField
            label="Image 2"
            name="image2"
            currentValue={currentImages.image2}
            onChange={handleFileChange}
          />
          <ImageUploadField
            label="Image 3"
            name="image3"
            currentValue={currentImages.image3}
            onChange={handleFileChange}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-red-600 py-2 px-4 font-semibold hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Saving..." : editingId ? "Save Changes" : "Add Character"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg bg-zinc-800 py-2 px-4 font-semibold hover:bg-zinc-700"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <CharacterList key={listKey} onEdit={handleEdit} />
    </div>
  );
}
