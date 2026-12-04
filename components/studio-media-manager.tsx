"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  RefreshCw,
  RotateCcw,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import type { MediaManifest } from "@/lib/media-store";

type SectionTab = "gallery" | "hero" | "about" | "video";

export function StudioMediaManager() {
  const [manifest, setManifest] = useState<MediaManifest | null>(null);
  const [storageMode, setStorageMode] = useState<"blob" | "local">("local");
  const [activeTab, setActiveTab] = useState<SectionTab>("gallery");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Add form state
  const [addFile, setAddFile] = useState<File | null>(null);
  const [addUrl, setAddUrl] = useState("");
  const [addCaptionEn, setAddCaptionEn] = useState("");
  const [addCaptionHinglish, setAddCaptionHinglish] = useState("");
  const [addTitleEn, setAddTitleEn] = useState("");
  const [addTitleHinglish, setAddTitleHinglish] = useState("");
  const [addAspect, setAddAspect] = useState<"portrait" | "landscape">("landscape");

  // Replace target state
  const [replaceTarget, setReplaceTarget] = useState<{
    section: SectionTab;
    id: string;
    label: string;
  } | null>(null);
  const [replaceFile, setReplaceFile] = useState<File | null>(null);
  const [replaceUrl, setReplaceUrl] = useState("");
  const [replaceCaptionEn, setReplaceCaptionEn] = useState("");
  const [replaceCaptionHinglish, setReplaceCaptionHinglish] = useState("");
  const [replaceTitleEn, setReplaceTitleEn] = useState("");
  const [replaceTitleHinglish, setReplaceTitleHinglish] = useState("");

  async function loadMedia() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/media", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load media");
      const data = await res.json();
      setManifest({
        heroImages: data.heroImages,
        aboutImage: data.aboutImage,
        galleryItems: data.galleryItems,
        showcaseVideos: data.showcaseVideos,
      });
      setStorageMode(data.storageMode || "local");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Error loading media");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMedia();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!addFile && !addUrl.trim()) {
      setErrorMsg("Please choose a file or enter a media URL.");
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("action", "add");
      fd.append("section", activeTab);
      if (addFile) fd.append("file", addFile);
      if (addUrl.trim()) fd.append("url", addUrl.trim());
      if (addCaptionEn.trim()) fd.append("captionEn", addCaptionEn.trim());
      if (addCaptionHinglish.trim())
        fd.append("captionHinglish", addCaptionHinglish.trim());
      if (addTitleEn.trim()) fd.append("titleEn", addTitleEn.trim());
      if (addTitleHinglish.trim())
        fd.append("titleHinglish", addTitleHinglish.trim());
      fd.append("aspect", addAspect);

      const res = await fetch("/api/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add media");

      setManifest(data);
      setAddFile(null);
      setAddUrl("");
      setAddCaptionEn("");
      setAddCaptionHinglish("");
      setAddTitleEn("");
      setAddTitleHinglish("");
      setStatusMsg("Added successfully! Website updated.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to add");
    } finally {
      setBusy(false);
    }
  }

  async function handleReplace(e: React.FormEvent) {
    e.preventDefault();
    if (!replaceTarget) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("action", "replace");
      fd.append("section", replaceTarget.section);
      fd.append("id", replaceTarget.id);
      if (replaceFile) fd.append("file", replaceFile);
      if (replaceUrl.trim()) fd.append("url", replaceUrl.trim());
      if (replaceCaptionEn.trim())
        fd.append("captionEn", replaceCaptionEn.trim());
      if (replaceCaptionHinglish.trim())
        fd.append("captionHinglish", replaceCaptionHinglish.trim());
      if (replaceTitleEn.trim()) fd.append("titleEn", replaceTitleEn.trim());
      if (replaceTitleHinglish.trim())
        fd.append("titleHinglish", replaceTitleHinglish.trim());

      const res = await fetch("/api/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to replace media");

      setManifest(data);
      setReplaceTarget(null);
      setReplaceFile(null);
      setReplaceUrl("");
      setStatusMsg("Replaced successfully! Website updated.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to replace");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(section: SectionTab, id: string) {
    if (!confirm("Delete this item from the website?")) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/media", {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ section, id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete");
      setManifest(data);
      setStatusMsg("Deleted successfully!");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setBusy(false);
    }
  }

  async function handleReset() {
    if (!confirm("Reset all photos and videos back to original defaults?")) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/media", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to reset");
      setManifest(data);
      setStatusMsg("Reset to default photos & videos.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to reset");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Studio Media Manager
            </h1>
            <p className="text-sm text-muted-foreground">
              Add, delete, or replace website photos &amp; videos. Storage mode:{" "}
              <span className="font-medium text-foreground">
                {storageMode === "blob" ? "Vercel Blob (Live)" : "Local Filesystem"}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            disabled={busy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Defaults
          </button>
        </div>

        {statusMsg && (
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm">
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm">
            {errorMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "gallery", label: `Gallery (${manifest?.galleryItems.length ?? 0})` },
              { id: "hero", label: `Hero Slider (${manifest?.heroImages.length ?? 0})` },
              { id: "about", label: "About Photo (1)" },
              { id: "video", label: `Videos (${manifest?.showcaseVideos.length ?? 0})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setReplaceTarget(null);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Add Form (not shown for single About photo) */}
        {activeTab !== "about" && (
          <form
            onSubmit={handleAdd}
            className="p-5 rounded-xl border border-border bg-card space-y-4"
          >
            <h2 className="text-lg font-semibold flex items-center gap-2">
              {activeTab === "video" ? (
                <Video className="w-5 h-5" />
              ) : (
                <ImagePlus className="w-5 h-5" />
              )}
              Add New {activeTab === "video" ? "Video" : "Photo"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">
                  Upload File ({activeTab === "video" ? "MP4 / WebM" : "JPG / PNG / WebP"})
                </label>
                <input
                  type="file"
                  accept={activeTab === "video" ? "video/*" : "image/*"}
                  onChange={(e) => setAddFile(e.target.files?.[0] || null)}
                  className="w-full text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Or Paste Media URL
                </label>
                <input
                  type="text"
                  value={addUrl}
                  onChange={(e) => setAddUrl(e.target.value)}
                  placeholder="https://... or /assets/..."
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                />
              </div>
              {activeTab === "video" && (
                <>
                  <input
                    type="text"
                    value={addTitleEn}
                    onChange={(e) => setAddTitleEn(e.target.value)}
                    placeholder="Video Title (English)"
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                  />
                  <input
                    type="text"
                    value={addTitleHinglish}
                    onChange={(e) => setAddTitleHinglish(e.target.value)}
                    placeholder="Video Title (Hinglish)"
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                  />
                </>
              )}
              <input
                type="text"
                value={addCaptionEn}
                onChange={(e) => setAddCaptionEn(e.target.value)}
                placeholder="Caption / Alt (English)"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
              />
              <input
                type="text"
                value={addCaptionHinglish}
                onChange={(e) => setAddCaptionHinglish(e.target.value)}
                placeholder="Caption / Alt (Hinglish)"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
              />
              {activeTab === "video" && (
                <select
                  value={addAspect}
                  onChange={(e) =>
                    setAddAspect(
                      e.target.value === "portrait" ? "portrait" : "landscape"
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                >
                  <option value="landscape">Landscape (Wide)</option>
                  <option value="portrait">Portrait (Vertical)</option>
                </select>
              )}
            </div>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              Add to {activeTab}
            </button>
          </form>
        )}

        {/* Replace Modal/Panel */}
        {replaceTarget && (
          <form
            onSubmit={handleReplace}
            className="p-5 rounded-xl border-2 border-primary bg-card space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                Replace: {replaceTarget.label}
              </h3>
              <button
                type="button"
                onClick={() => setReplaceTarget(null)}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="file"
                accept={replaceTarget.section === "video" ? "video/*" : "image/*"}
                onChange={(e) => setReplaceFile(e.target.files?.[0] || null)}
                className="w-full text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-primary file:text-primary-foreground"
              />
              <input
                type="text"
                value={replaceUrl}
                onChange={(e) => setReplaceUrl(e.target.value)}
                placeholder="Or paste new URL (leave empty to keep existing)"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
              />
              {replaceTarget.section === "video" && (
                <>
                  <input
                    type="text"
                    value={replaceTitleEn}
                    onChange={(e) => setReplaceTitleEn(e.target.value)}
                    placeholder="New Title (English)"
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                  />
                  <input
                    type="text"
                    value={replaceTitleHinglish}
                    onChange={(e) => setReplaceTitleHinglish(e.target.value)}
                    placeholder="New Title (Hinglish)"
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                  />
                </>
              )}
              <input
                type="text"
                value={replaceCaptionEn}
                onChange={(e) => setReplaceCaptionEn(e.target.value)}
                placeholder="New Caption (English)"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
              />
              <input
                type="text"
                value={replaceCaptionHinglish}
                onChange={(e) => setReplaceCaptionHinglish(e.target.value)}
                placeholder="New Caption (Hinglish)"
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Save Replacement
            </button>
          </form>
        )}

        {/* List */}
        {loading ? (
          <div className="py-12 text-center text-muted-foreground">
            Loading media...
          </div>
        ) : !manifest ? null : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeTab === "gallery" &&
              manifest.galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-card overflow-hidden flex flex-col"
                >
                  <img
                    src={item.src}
                    alt={item.altEn}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-3 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium line-clamp-1">
                        {item.captionHinglish}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {item.captionEn}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReplaceTarget({
                            section: "gallery",
                            id: item.id,
                            label: item.captionEn,
                          });
                          setReplaceCaptionEn(item.captionEn);
                          setReplaceCaptionHinglish(item.captionHinglish);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs hover:bg-muted"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("gallery", item.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-red-500 text-xs hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

            {activeTab === "hero" &&
              manifest.heroImages.map((item, idx) => (
                <div
                  key={`${item.src}-${idx}`}
                  className="rounded-xl border border-border bg-card overflow-hidden flex flex-col"
                >
                  <img
                    src={item.src}
                    alt={item.altEn}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-3 flex-1 flex flex-col justify-between gap-3">
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {item.altHinglish}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReplaceTarget({
                            section: "hero",
                            id: String(idx),
                            label: `Hero Slide #${idx + 1}`,
                          });
                          setReplaceCaptionEn(item.altEn);
                          setReplaceCaptionHinglish(item.altHinglish);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs hover:bg-muted"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("hero", String(idx))}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-red-500 text-xs hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

            {activeTab === "about" && (
              <div className="rounded-xl border border-border bg-card overflow-hidden flex flex-col">
                <img
                  src={manifest.aboutImage.src}
                  alt={manifest.aboutImage.altEn}
                  className="w-full h-56 object-cover"
                />
                <div className="p-3 space-y-3">
                  <p className="text-xs text-muted-foreground">
                    {manifest.aboutImage.altHinglish}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReplaceTarget({
                        section: "about",
                        id: "about",
                        label: "About Section Photo",
                      });
                      setReplaceCaptionEn(manifest.aboutImage.altEn);
                      setReplaceCaptionHinglish(manifest.aboutImage.altHinglish);
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs hover:bg-muted"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Replace About Photo
                  </button>
                </div>
              </div>
            )}

            {activeTab === "video" &&
              manifest.showcaseVideos.map((vid) => (
                <div
                  key={vid.id}
                  className="rounded-xl border border-border bg-card overflow-hidden flex flex-col"
                >
                  <video
                    src={vid.src}
                    controls
                    className="w-full h-48 object-cover bg-black"
                  />
                  <div className="p-3 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium">{vid.titleHinglish}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {vid.captionHinglish}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReplaceTarget({
                            section: "video",
                            id: vid.id,
                            label: vid.titleEn,
                          });
                          setReplaceTitleEn(vid.titleEn);
                          setReplaceTitleHinglish(vid.titleHinglish);
                          setReplaceCaptionEn(vid.captionEn);
                          setReplaceCaptionHinglish(vid.captionHinglish);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs hover:bg-muted"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("video", vid.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 text-red-500 text-xs hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
