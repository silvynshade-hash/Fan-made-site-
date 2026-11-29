import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { readCharacters, writeCharacters } from "@/lib/data";

function isAdmin(request: Request) {
  const cookie = request.headers.get("cookie") ?? "";
  return cookie.includes("admin_session=1");
}

async function uploadImageFile(file: File): Promise<string> {
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const ext = path.extname(file.name) || ".png";
  const filename = `${crypto.randomUUID()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadsDir, filename), buffer);
  return `/uploads/${filename}`;
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const list = await readCharacters();
  const target = list.find((c) => c.id === id);
  const next = list.filter((c) => c.id !== id);
  await writeCharacters(next);

  // Delete main image and all gallery images
  const imagesToDelete = [
    target?.image,
    target?.image1,
    target?.image2,
    target?.image3,
  ].filter((img): img is string => typeof img === "string" && img.startsWith("/uploads/"));

  for (const img of imagesToDelete) {
    const filePath = path.join(process.cwd(), "public", img);
    try {
      await fs.unlink(filePath);
    } catch {
      // ignore missing file
    }
  }

  return NextResponse.json({ ok: true });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const formData = await request.formData();
  const name = String(formData.get("name") ?? "");
  const slug = String(formData.get("slug") ?? "");
  const intro = String(formData.get("intro") ?? "");
  const status = String(formData.get("status") ?? "draft") as "draft" | "published";

  const list = await readCharacters();
  const targetIndex = list.findIndex((c) => c.id === id);
  if (targetIndex === -1) {
    return NextResponse.json({ error: "Character not found" }, { status: 404 });
  }

  const target = list[targetIndex];

  // Handle main image upload (replace if new file provided)
  let image = target.image;
  const mainFile = formData.get("image");
  if (mainFile instanceof File && mainFile.size > 0) {
    image = await uploadImageFile(mainFile);
    // Delete old main image
    if (target.image?.startsWith("/uploads/") && target.image !== image) {
      try {
        await fs.unlink(path.join(process.cwd(), "public", target.image));
      } catch {
        // ignore missing file
      }
    }
  }

  // Handle gallery images (image1, image2, image3)
  const galleryImages: Record<string, string | undefined> = {};
  for (const key of ["image1", "image2", "image3"] as const) {
    const existing = (target as Record<string, string | undefined>)[key];
    const file = formData.get(key);
    const replaceFlag = formData.get(`replace_${key}`);

    if (file instanceof File && file.size > 0) {
      // Upload new image and delete old one
      galleryImages[key] = await uploadImageFile(file);
      if (existing?.startsWith("/uploads/") && existing !== galleryImages[key]) {
        try {
          await fs.unlink(path.join(process.cwd(), "public", existing));
        } catch {
          // ignore missing file
        }
      }
    } else if (replaceFlag === "true") {
      // Explicitly remove the image
      galleryImages[key] = undefined;
      if (existing?.startsWith("/uploads/")) {
        try {
          await fs.unlink(path.join(process.cwd(), "public", existing));
        } catch {
          // ignore missing file
        }
      }
    } else {
      // Keep existing image
      galleryImages[key] = existing;
    }
  }

  const updated = {
    ...target,
    name,
    slug,
    intro,
    status,
    image,
    image1: galleryImages.image1,
    image2: galleryImages.image2,
    image3: galleryImages.image3,
  };

  list[targetIndex] = updated;
  await writeCharacters(list);

  return NextResponse.json({ ok: true, character: updated });
}
