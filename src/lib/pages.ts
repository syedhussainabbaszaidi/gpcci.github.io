import fs from "node:fs";
import path from "node:path";

export interface PageData {
  slug: string;
  title: string;
  description: string;
  ogImage: string;
  bodyClass: string;
  html: string;
}

export interface PageIndexEntry {
  slug: string;
  title: string;
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(p: string): string {
  if (!BASE_PATH) return p;
  if (p.startsWith("/")) return `${BASE_PATH}${p}`;
  return `${BASE_PATH}/${p}`;
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "pages");
const INDEX_FILE = path.join(process.cwd(), "src", "data", "pages-index.json");

export function getAllSlugs(): string[] {
  const entries: PageIndexEntry[] = JSON.parse(fs.readFileSync(INDEX_FILE, "utf8"));
  return entries.map((e) => e.slug);
}

export function getPageData(slug: string): PageData | null {
  const filePath = path.join(DATA_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const data: PageData = JSON.parse(fs.readFileSync(filePath, "utf8"));
  if (BASE_PATH) {
    data.ogImage = data.ogImage.startsWith("/assets/")
      ? `${BASE_PATH}${data.ogImage}`
      : data.ogImage;
    data.html = data.html
      .replace(/(src|href)=(["'])\/assets\//g, `$1=$2${BASE_PATH}/assets/`)
      .replace(/url\((['"]?)\/assets\//g, `url($1${BASE_PATH}/assets/`);
  }
  return data;
}
