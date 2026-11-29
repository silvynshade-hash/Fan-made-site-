import fs from "node:fs/promises";
import path from "node:path";

export type StoredCharacter = {
  id: string;
  name: string;
  slug: string;
  intro: string;
  status: "draft" | "published";
  image: string;
  image1?: string;
  image2?: string;
  image3?: string;
};

export async function readCharacters(): Promise<StoredCharacter[]> {
  try {
    const file = path.join(process.cwd(), "data", "characters.json");
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as StoredCharacter[];
  } catch {
    return [];
  }
}

export async function writeCharacters(list: StoredCharacter[]) {
  const file = path.join(process.cwd(), "data", "characters.json");
  await fs.writeFile(file, JSON.stringify(list, null, 2));
}
