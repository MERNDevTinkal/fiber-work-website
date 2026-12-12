import fs from "fs/promises";
import path from "path";
import {
  ABOUT_IMAGE,
  GALLERY_ITEMS,
  HERO_IMAGES,
  VIDEOS,
  type GalleryItem,
  type HeroImage,
  type VideoItem,
} from "@/lib/site-content";

export interface MediaManifest {
  heroImages: HeroImage[];
  aboutImage: HeroImage;
  galleryItems: GalleryItem[];
  showcaseVideos: VideoItem[];
}

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_MANIFEST_PATH = path.join(LOCAL_DATA_DIR, "media-manifest.json");
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const BLOB_MANIFEST_KEY = "abhi-creation/media-manifest.json";

export function getDefaultManifest(): MediaManifest {
  return {
    heroImages: HERO_IMAGES,
    aboutImage: ABOUT_IMAGE,
    galleryItems: GALLERY_ITEMS,
    showcaseVideos: VIDEOS,
  };
}

function getBlobToken(): string | undefined {
  return process.env.BLOB_READ_WRITE_TOKEN?.trim() || undefined;
}

async function readBlobManifest(token: string): Promise<MediaManifest | null> {
  try {
    const listRes = await fetch(
      `https://blob.vercel-storage.com?prefix=${encodeURIComponent(BLOB_MANIFEST_KEY)}&limit=1`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }
    );
    if (!listRes.ok) return null;
    const listData = (await listRes.json()) as {
      blobs?: Array<{ url: string; pathname: string }>;
    };
    const match = listData.blobs?.find((b) => b.pathname === BLOB_MANIFEST_KEY);
    if (!match?.url) return null;

    const fileRes = await fetch(match.url, { cache: "no-store" });
    if (!fileRes.ok) return null;
    return (await fileRes.json()) as MediaManifest;
  } catch {
    return null;
  }
}

export async function getMediaManifest(): Promise<MediaManifest> {
  const defaults = getDefaultManifest();
  const token = getBlobToken();

  if (token) {
    const blobData = await readBlobManifest(token);
    if (blobData) {
      return {
        heroImages: blobData.heroImages ?? defaults.heroImages,
        aboutImage: blobData.aboutImage ?? defaults.aboutImage,
        galleryItems: blobData.galleryItems ?? defaults.galleryItems,
        showcaseVideos: blobData.showcaseVideos ?? defaults.showcaseVideos,
      };
    }
    return defaults;
  }

  try {
    const raw = await fs.readFile(LOCAL_MANIFEST_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<MediaManifest>;
    return {
      heroImages: parsed.heroImages ?? defaults.heroImages,
      aboutImage: parsed.aboutImage ?? defaults.aboutImage,
      galleryItems: parsed.galleryItems ?? defaults.galleryItems,
      showcaseVideos: parsed.showcaseVideos ?? defaults.showcaseVideos,
    };
  } catch {
    return defaults;
  }
}

export async function saveMediaManifest(manifest: MediaManifest): Promise<void> {
  const token = getBlobToken();
  const body = JSON.stringify(manifest, null, 2);

  if (token) {
    const res = await fetch(
      `https://blob.vercel-storage.com/${BLOB_MANIFEST_KEY}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "content-type": "application/json",
          "x-add-random-suffix": "0",
        },
        body,
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Failed to save manifest to Vercel Blob: ${text}`);
    }
    return;
  }

  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_MANIFEST_PATH, body, "utf-8");
}

export async function uploadMediaFile(
  file: File,
  folder: "images" | "videos"
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const uniqueName = `abhi-fiber-art-sheikhpura-bihar-${Date.now()}-${safeName}`;
  const token = getBlobToken();

  if (token) {
    const pathname = `abhi-creation/${folder}/${uniqueName}`;
    const arrayBuffer = await file.arrayBuffer();
    const res = await fetch(`https://blob.vercel-storage.com/${pathname}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": file.type || "application/octet-stream",
        "x-add-random-suffix": "0",
      },
      body: arrayBuffer,
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Vercel Blob upload failed: ${text}`);
    }
    const data = (await res.json()) as { url: string };
    return data.url;
  }

  const targetDir = path.join(LOCAL_UPLOADS_DIR, folder);
  await fs.mkdir(targetDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(targetDir, uniqueName), buffer);
  return `/uploads/${folder}/${uniqueName}`;
}

export async function deleteMediaFile(url: string): Promise<void> {
  if (!url) return;
  const token = getBlobToken();

  if (token && url.includes("blob.vercel-storage.com")) {
    try {
      await fetch("https://blob.vercel-storage.com/delete", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({ urls: [url] }),
      });
    } catch {
      // Ignore cleanup errors
    }
    return;
  }

  if (url.startsWith("/uploads/")) {
    const localPath = path.join(process.cwd(), "public", url);
    try {
      await fs.unlink(localPath);
    } catch {
      // Ignore if file doesn't exist
    }
  }
}
