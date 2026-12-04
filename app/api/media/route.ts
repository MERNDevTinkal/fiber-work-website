import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  deleteMediaFile,
  getDefaultManifest,
  getMediaManifest,
  saveMediaManifest,
  uploadMediaFile,
} from "@/lib/media-store";
import { generateMediaMetadata } from "@/lib/media-ai";
import { isStudioAuthorized } from "@/lib/studio-auth";

export async function GET() {
  try {
    const manifest = await getMediaManifest();
    return NextResponse.json({
      ...manifest,
      storageMode: process.env.BLOB_READ_WRITE_TOKEN ? "blob" : "local",
    });
  } catch (error) {
    console.error("GET /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to load media manifest" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    if (!(await isStudioAuthorized())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const body = (await req.json()) as { action?: string };
      if (body.action === "reset") {
        const defaults = getDefaultManifest();
        await saveMediaManifest(defaults);
        revalidatePath("/");
        return NextResponse.json(defaults);
      }
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const formData = await req.formData();
    const action = String(formData.get("action") || "add");
    const section = String(formData.get("section") || "gallery");
    const id = String(formData.get("id") || "");
    const file = formData.get("file") as File | null;
    const urlInput = String(formData.get("url") || "").trim();
    const captionEn = String(formData.get("captionEn") || "").trim();
    const captionHinglish = String(formData.get("captionHinglish") || "").trim();
    const titleEn = String(formData.get("titleEn") || "").trim();
    const titleHinglish = String(formData.get("titleHinglish") || "").trim();
    const orientation =
      String(formData.get("aspect") || "landscape") === "portrait"
        ? "portrait"
        : "landscape";

    const manifest = await getMediaManifest();
    let mediaUrl = urlInput;
    const filenameForAi = file?.name || urlInput.split("/").pop() || "fiber-work";

    if (file && file.size > 0) {
      const folder = section === "video" ? "videos" : "images";
      mediaUrl = await uploadMediaFile(file, folder);
    }

    const needsAiMeta =
      !captionEn || !captionHinglish || (section === "video" && (!titleEn || !titleHinglish));
    const aiMeta = needsAiMeta
      ? await generateMediaMetadata({ section, filename: filenameForAi })
      : null;

    const finalCaptionEn = captionEn || aiMeta?.captionEn || "Architectural Fiber Work";
    const finalCaptionHinglish =
      captionHinglish || aiMeta?.captionHinglish || finalCaptionEn;
    const finalAltEn = captionEn || aiMeta?.altEn || finalCaptionEn;
    const finalAltHinglish =
      captionHinglish || aiMeta?.altHinglish || finalCaptionHinglish;
    const finalTitleEn = titleEn || aiMeta?.titleEn || "Work Showcase";
    const finalTitleHinglish =
      titleHinglish || aiMeta?.titleHinglish || finalTitleEn;

    if (section === "hero") {
      if (action === "replace") {
        const idx = Number(id);
        if (!Number.isInteger(idx) || idx < 0 || idx >= manifest.heroImages.length) {
          return NextResponse.json({ error: "Invalid hero index" }, { status: 400 });
        }
        const existing = manifest.heroImages[idx];
        if (mediaUrl && mediaUrl !== existing.src) {
          await deleteMediaFile(existing.src);
        }
        manifest.heroImages[idx] = {
          ...existing,
          src: mediaUrl || existing.src,
          altEn: captionEn || aiMeta?.altEn || existing.altEn,
          altHinglish: captionHinglish || aiMeta?.altHinglish || existing.altHinglish,
        };
      } else {
        if (!mediaUrl) {
          return NextResponse.json({ error: "Image file or URL required" }, { status: 400 });
        }
        manifest.heroImages.push({
          src: mediaUrl,
          width: 1600,
          height: 719,
          altEn: finalAltEn,
          altHinglish: finalAltHinglish,
        });
      }
    } else if (section === "about") {
      if (mediaUrl && mediaUrl !== manifest.aboutImage.src) {
        await deleteMediaFile(manifest.aboutImage.src);
      }
      manifest.aboutImage = {
        ...manifest.aboutImage,
        src: mediaUrl || manifest.aboutImage.src,
        altEn: captionEn || aiMeta?.altEn || manifest.aboutImage.altEn,
        altHinglish:
          captionHinglish || aiMeta?.altHinglish || manifest.aboutImage.altHinglish,
      };
    } else if (section === "gallery") {
      if (action === "replace") {
        const idx = manifest.galleryItems.findIndex((item) => item.id === id);
        if (idx === -1) {
          return NextResponse.json({ error: "Gallery item not found" }, { status: 404 });
        }
        const existing = manifest.galleryItems[idx];
        if (mediaUrl && mediaUrl !== existing.src) {
          await deleteMediaFile(existing.src);
        }
        manifest.galleryItems[idx] = {
          ...existing,
          src: mediaUrl || existing.src,
          captionEn: captionEn || aiMeta?.captionEn || existing.captionEn,
          captionHinglish:
            captionHinglish || aiMeta?.captionHinglish || existing.captionHinglish,
          altEn: captionEn || aiMeta?.altEn || existing.altEn,
          altHinglish:
            captionHinglish || aiMeta?.altHinglish || existing.altHinglish,
        };
      } else {
        if (!mediaUrl) {
          return NextResponse.json({ error: "Image file or URL required" }, { status: 400 });
        }
        manifest.galleryItems.unshift({
          id: `gallery-${Date.now()}`,
          src: mediaUrl,
          width: 1200,
          height: 900,
          category: "facades",
          aspectClass: "aspect-[4/3]",
          captionEn: finalCaptionEn,
          captionHinglish: finalCaptionHinglish,
          altEn: finalAltEn,
          altHinglish: finalAltHinglish,
        });
      }
    } else if (section === "video") {
      if (action === "replace") {
        const idx = manifest.showcaseVideos.findIndex((item) => item.id === id);
        if (idx === -1) {
          return NextResponse.json({ error: "Video item not found" }, { status: 404 });
        }
        const existing = manifest.showcaseVideos[idx];
        if (mediaUrl && mediaUrl !== existing.src) {
          await deleteMediaFile(existing.src);
        }
        manifest.showcaseVideos[idx] = {
          ...existing,
          src: mediaUrl || existing.src,
          titleEn: titleEn || aiMeta?.titleEn || existing.titleEn,
          titleHinglish:
            titleHinglish || aiMeta?.titleHinglish || existing.titleHinglish,
          captionEn: captionEn || aiMeta?.captionEn || existing.captionEn,
          captionHinglish:
            captionHinglish || aiMeta?.captionHinglish || existing.captionHinglish,
          orientation,
        };
      } else {
        if (!mediaUrl) {
          return NextResponse.json({ error: "Video file or URL required" }, { status: 400 });
        }
        manifest.showcaseVideos.unshift({
          id: `video-${Date.now()}`,
          src: mediaUrl,
          poster: "",
          orientation,
          titleEn: finalTitleEn,
          titleHinglish: finalTitleHinglish,
          captionEn: finalCaptionEn,
          captionHinglish: finalCaptionHinglish,
        });
      }
    } else {
      return NextResponse.json({ error: "Invalid section" }, { status: 400 });
    }

    await saveMediaManifest(manifest);
    revalidatePath("/");
    return NextResponse.json(manifest);
  } catch (error) {
    console.error("POST /api/media error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to update media",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    if (!(await isStudioAuthorized())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = (await req.json()) as {
      section?: string;
      id?: string;
    };
    const { section, id } = body;
    if (!section || id === undefined) {
      return NextResponse.json(
        { error: "section and id are required" },
        { status: 400 }
      );
    }

    const manifest = await getMediaManifest();

    if (section === "hero") {
      const idx = Number(id);
      if (!Number.isInteger(idx) || idx < 0 || idx >= manifest.heroImages.length) {
        return NextResponse.json({ error: "Invalid hero index" }, { status: 400 });
      }
      const [removed] = manifest.heroImages.splice(idx, 1);
      if (removed?.src) await deleteMediaFile(removed.src);
    } else if (section === "gallery") {
      const idx = manifest.galleryItems.findIndex((item) => item.id === id);
      if (idx === -1) {
        return NextResponse.json({ error: "Gallery item not found" }, { status: 404 });
      }
      const [removed] = manifest.galleryItems.splice(idx, 1);
      if (removed?.src) await deleteMediaFile(removed.src);
    } else if (section === "video") {
      const idx = manifest.showcaseVideos.findIndex((item) => item.id === id);
      if (idx === -1) {
        return NextResponse.json({ error: "Video item not found" }, { status: 404 });
      }
      const [removed] = manifest.showcaseVideos.splice(idx, 1);
      if (removed?.src) await deleteMediaFile(removed.src);
    } else {
      return NextResponse.json({ error: "Invalid section" }, { status: 400 });
    }

    await saveMediaManifest(manifest);
    revalidatePath("/");
    return NextResponse.json(manifest);
  } catch (error) {
    console.error("DELETE /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to delete media item" },
      { status: 500 }
    );
  }
}
