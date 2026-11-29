import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { readCharacters } from "@/lib/data";

export async function GET() {
  try {
    const characters = await readCharacters();
    return NextResponse.json(characters);
  } catch {
    return NextResponse.json([]);
  }
}

async function uploadImageFile(file: File): Promise<string> {
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const ext = path.extname(file.name) || ".png";
  const filename = `${randomUUID()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadsDir, filename), buffer);
  return `/uploads/${filename}`;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = String(formData.get("name") ?? "");
    const slug = String(formData.get("slug") ?? "");
    const intro = String(formData.get("intro") ?? "");
    const status = String(formData.get("status") ?? "draft") as "draft" | "published";

    if (!name || !slug) {
      return NextResponse.json({ error: "Name and slug are required" }, { status: 400 });
    }

    let image = "";
    const mainFile = formData.get("image");
    if (mainFile instanceof File && mainFile.size > 0) {
      image = await uploadImageFile(mainFile);
    }

    // Handle gallery images (image1, image2, image3)
    const galleryImages: string[] = [];
    for (const key of ["image1", "image2", "image3"] as const) {
      const file = formData.get(key);
      if (file instanceof File && file.size > 0) {
        const uploadedPath = await uploadImageFile(file);
        galleryImages.push(uploadedPath);
      } else {
        galleryImages.push("");
      }
    }

    const dataFile = path.join(process.cwd(), "data", "characters.json");
    let list: unknown[] = [];
    try {
      list = JSON.parse(await fs.readFile(dataFile, "utf8"));
    } catch {
      list = [];
    }
    const newChar = {
      id: randomUUID(),
      name,
      slug,
      intro,
      status,
      image,
      image1: galleryImages[0] || undefined,
      image2: galleryImages[1] || undefined,
      image3: galleryImages[2] || undefined,
    };
    list.push(newChar);
    await fs.writeFile(dataFile, JSON.stringify(list, null, 2));

    return NextResponse.json({ success: true, character: newChar }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
