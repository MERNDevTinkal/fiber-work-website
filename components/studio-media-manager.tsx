"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  Lock,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  Video,
  X,
} from "lucide-react";
import type { MediaManifest } from "@/lib/media-store";

type SectionTab = "gallery" | "hero" | "about" | "video";

export function StudioMediaManager() {
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [accessCode, setAccessCode] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [manifest, setManifest] = useState<MediaManifest | null>(null);
  const [storageMode, setStorageMode] = useState<"blob" | "local">("local");
  const [activeTab, setActiveTab] = useState<SectionTab>("gallery");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Add file state
  const [addFile, setAddFile] = useState<File | null>(null);
  const addInputRef = useRef<HTMLInputElement>(null);

  // Replace target state
  const [replaceTarget, setReplaceTarget] = useState<{
    section: SectionTab;
    id: string;
    label: string;
  } | null>(null);
  const [replaceFile, setReplaceFile] = useState<File | null>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);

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
    async function init() {
      try {
        const res = await fetch("/api/studio-auth", { cache: "no-store" });
        const data = (await res.json()) as { authorized?: boolean };
        if (data.authorized) {
          setAuthorized(true);
          await loadMedia();
        } else {
          setAuthorized(false);
          setLoading(false);
        }
      } catch {
        setAuthorized(false);
        setLoading(false);
      }
    }
    init();
  }, []);

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (!accessCode.trim()) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/studio-auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: accessCode.trim() }),
      });
      if (!res.ok) {
        setAuthError("Wrong access code. Please try again.");
        setAuthBusy(false);
        return;
      }
      setAuthorized(true);
      setAccessCode("");
      await loadMedia();
    } catch {
      setAuthError("Unable to verify code. Please try again.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLock() {
    await fetch("/api/studio-auth", { method: "DELETE" });
    setAuthorized(false);
    setManifest(null);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!addFile) {
      setErrorMsg(
        activeTab === "video"
          ? "Please select a video file first."
          : "Please select an image file first."
      );
      return;
    }

    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("action", "add");
      fd.append("section", activeTab);
      fd.append("file", addFile);

      const res = await fetch("/api/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to upload");

      setManifest(data);
      setAddFile(null);
      if (addInputRef.current) addInputRef.current.value = "";
      setStatusMsg("Uploaded! AI generated title & captions automatically.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to upload");
    } finally {
      setBusy(false);
    }
  }

  async function handleReplace(e: React.FormEvent) {
    e.preventDefault();
    if (!replaceTarget || !replaceFile) {
      setErrorMsg("Please select a new file to replace.");
      return;
    }

    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("action", "replace");
      fd.append("section", replaceTarget.section);
      fd.append("id", replaceTarget.id);
      fd.append("file", replaceFile);

      const res = await fetch("/api/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to replace");

      setManifest(data);
      setReplaceTarget(null);
      setReplaceFile(null);
      if (replaceInputRef.current) replaceInputRef.current.value = "";
      setStatusMsg("Replaced! Website updated with AI captions.");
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

  if (authorized === null) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 space-y-5 shadow-lg"
        >
          <div className="space-y-1.5 text-center">
            <div className="mx-auto w-11 h-11 rounded-full bg-primary/15 text-primary flex items-center justify-center mb-2">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold">Photo &amp; Video Manager</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Website ke photos aur videos badalne ke liye access code daalein.
            </p>
          </div>

          {authError && (
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs text-center">
              {authError}
            </div>
          )}

          <input
            type="password"
            inputMode="numeric"
            autoFocus
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            placeholder="Code daalein"
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-center text-lg tracking-[0.35em] font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
          />

          <button
            type="submit"
            disabled={authBusy || !accessCode.trim()}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50"
          >
            {authBusy ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Unlock className="w-4 h-4" />
            )}
            {authBusy ? "Check ho raha hai..." : "Open Karein"}
          </button>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Website par wapas jayein
            </Link>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground px-3 py-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border pb-4">
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Website par wapas jayein
            </Link>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight">
              Website Photo &amp; Video Manager
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 flex flex-wrap items-center gap-1.5">
              <span>Nayi photo/video daalein, badlein ya hatayein.</span>
              <span className="inline-flex items-center gap-1 text-primary font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                Title/Caption AI khud likhega
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={handleReset}
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs sm:text-sm hover:bg-muted disabled:opacity-50"
            >
              <RotateCcw className="w-4 h-4" />
              Purana Reset Karein
            </button>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs sm:text-sm hover:bg-muted"
            >
              <Lock className="w-4 h-4" />
              Lock Karein
            </button>
          </div>
        </div>

        {/* Alerts */}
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

        {/* Responsive Scrollable Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {(
            [
              {
                id: "gallery",
                label: `Kaam ki Photos (${manifest?.galleryItems.length ?? 0})`,
              },
              {
                id: "hero",
                label: `Sabse Upar Slider (${manifest?.heroImages.length ?? 0})`,
              },
              { id: "about", label: "Hamare Baare Mein Photo (1)" },
              {
                id: "video",
                label: `Kaam ke Videos (${manifest?.showcaseVideos.length ?? 0})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setReplaceTarget(null);
                setAddFile(null);
                if (addInputRef.current) addInputRef.current.value = "";
              }}
              className={`shrink-0 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                activeTab === tab.id
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-border bg-card text-foreground shadow-xs hover:bg-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Clear Hinglish Placement Guide */}
        <div className="p-3 rounded-lg bg-muted/60 border border-border text-xs sm:text-sm text-muted-foreground">
          {activeTab === "gallery" &&
            "📍 Ye photos website ke 'Hamara Kaam / Project Gallery' section mein dikhti hain."}
          {activeTab === "hero" &&
            "📍 Ye photos website kholte hi sabse upar bade banner slider mein chalti hain."}
          {activeTab === "about" &&
            "📍 Ye photo website ke 'Hamare Baare Mein (About Us)' section mein dikhti hai."}
          {activeTab === "video" &&
            "📍 Ye videos website ke 'Kaam ke Videos' section mein dikhte hain."}
        </div>

        {/* Simple Add Box (File Upload Only — AI handles titles/captions) */}
        {activeTab !== "about" && (
          <form
            onSubmit={handleAdd}
            className="p-4 sm:p-5 rounded-xl border border-border bg-card space-y-3"
          >
            <h2 className="text-base sm:text-lg font-semibold flex items-center gap-2">
              {activeTab === "video" ? (
                <Video className="w-5 h-5 text-primary" />
              ) : (
                <ImagePlus className="w-5 h-5 text-primary" />
              )}
              {activeTab === "video" ? "Naya Video Daalein" : "Nayi Photo Daalein"}
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <input
                ref={addInputRef}
                type="file"
                accept={activeTab === "video" ? "video/*" : "image/*"}
                onChange={(e) => setAddFile(e.target.files?.[0] || null)}
                className="w-full text-xs sm:text-sm file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/15 file:text-primary file:font-medium hover:file:bg-primary/25 cursor-pointer"
              />
              <button
                type="submit"
                disabled={busy || !addFile}
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50"
              >
                {busy ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                {busy
                  ? "Upload ho raha hai..."
                  : activeTab === "video"
                    ? "Video Upload Karein"
                    : "Photo Upload Karein"}
              </button>
            </div>
          </form>
        )}

        {/* Replace Modal / Panel */}
        {replaceTarget && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <form
              onSubmit={handleReplace}
              className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl border border-border bg-card p-5 space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-base truncate">
                  Replace: {replaceTarget.label}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setReplaceTarget(null);
                    setReplaceFile(null);
                  }}
                  className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <input
                ref={replaceInputRef}
                type="file"
                accept={replaceTarget.section === "video" ? "video/*" : "image/*"}
                onChange={(e) => setReplaceFile(e.target.files?.[0] || null)}
                className="w-full text-xs sm:text-sm file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/15 file:text-primary file:font-medium cursor-pointer"
              />

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setReplaceTarget(null);
                    setReplaceFile(null);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy || !replaceFile}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium disabled:opacity-50"
                >
                  {busy ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4" />
                  )}
                  {busy ? "Saving..." : "Replace"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Media Grid */}
        {loading ? (
          <div className="py-12 text-center text-muted-foreground text-sm">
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
                    className="w-full h-48 sm:h-52 object-cover"
                  />
                  <div className="p-3 flex-1 flex flex-col justify-between gap-3">
                    <p className="text-sm font-medium line-clamp-2">
                      {item.captionHinglish}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setReplaceTarget({
                            section: "gallery",
                            id: item.id,
                            label: item.captionHinglish,
                          })
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs sm:text-sm font-medium hover:bg-muted"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Badlein
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("gallery", item.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-500/30 text-red-500 text-xs sm:text-sm font-medium hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Hatayein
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
                    className="w-full h-48 sm:h-52 object-cover"
                  />
                  <div className="p-3 flex-1 flex flex-col justify-between gap-3">
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                      {item.altHinglish}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setReplaceTarget({
                            section: "hero",
                            id: String(idx),
                            label: `Hero Slide #${idx + 1}`,
                          })
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs sm:text-sm font-medium hover:bg-muted"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Badlein
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("hero", String(idx))}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-500/30 text-red-500 text-xs sm:text-sm font-medium hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Hatayein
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
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {manifest.aboutImage.altHinglish}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setReplaceTarget({
                        section: "about",
                        id: "about",
                        label: "About Section Photo",
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-border text-xs sm:text-sm font-medium hover:bg-muted"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Photo Badlein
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
                    playsInline
                    className="w-full h-48 sm:h-52 object-cover bg-black"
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
                        onClick={() =>
                          setReplaceTarget({
                            section: "video",
                            id: vid.id,
                            label: vid.titleHinglish,
                          })
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs sm:text-sm font-medium hover:bg-muted"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Badlein
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete("video", vid.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-500/30 text-red-500 text-xs sm:text-sm font-medium hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Hatayein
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
