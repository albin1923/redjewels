"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VizzHeading } from "@/components/VizzHeading";
import { EnquiryItem } from "@/lib/data";
import { useVenturesStore } from "@/lib/store";
import {
  Trash2,
  Plus,
  RotateCcw,
  Lock,
  LogOut,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Inbox,
} from "lucide-react";

type AdminTab = "enquiries" | "gallery" | "project" | "achievement" | "season";

export default function AdminPage() {
  const { gallery, projects, achievements, seasons, applySnapshot } = useVenturesStore();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState<AdminTab>("enquiries");
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [toast, setToast] = useState<{ msg: string; error?: boolean } | null>(null);

  const [gDivision, setGDivision] = useState<"mens" | "womens" | "constructions">("mens");
  const [gTitle, setGTitle] = useState("");
  const [gCategory, setGCategory] = useState("Matchday");
  const [gLocation, setGLocation] = useState("Kottayam, Kerala");
  const [gImage, setGImage] = useState("/images/photos/mens-match.jpg");
  const [gDesc, setGDesc] = useState("");

  const [pTitle, setPTitle] = useState("");
  const [pCategory, setPCategory] = useState<
    "Residential" | "Commercial" | "Sports Infrastructure" | "Structural Civil"
  >("Commercial");
  const [pLocation, setPLocation] = useState("Manganam, Kottayam");
  const [pStatus, setPStatus] = useState<"Completed" | "Ongoing" | "Upcoming">("Ongoing");
  const [pArea, setPArea] = useState("12,000 sq.ft");
  const [pYear, setPYear] = useState("2026");
  const [pImage, setPImage] = useState("/images/photos/constructions-commercial.jpg");
  const [pSummary, setPSummary] = useState("");

  const [aDivision, setADivision] = useState<"mens" | "womens">("womens");
  const [aYear, setAYear] = useState("2026");
  const [aTitle, setATitle] = useState("");
  const [aComp, setAComp] = useState("");
  const [aDetail, setADetail] = useState("");
  const [aImage, setAImage] = useState("/images/photos/womens-match.jpg");

  const [sDivision, setSDivision] = useState<"mens" | "womens">("mens");
  const [sSeason, setSSeason] = useState("2026–27");
  const [sSquad, setSSquad] = useState("");
  const [sLeague, setSLeague] = useState("");
  const [sPlayed, setSPlayed] = useState("10");
  const [sWon, setSWon] = useState("7");
  const [sDrawn, setSDrawn] = useState("2");
  const [sLost, setSLost] = useState("1");
  const [sGoals, setSGoals] = useState("24");
  const [sPos, setSPos] = useState("Champions");
  const [sHighlight, setSHighlight] = useState("");

  const showToast = (msg: string, error = false) => {
    setToast({ msg, error });
    setTimeout(() => setToast(null), 3500);
  };

  const loadAdminStore = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/items", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        applySnapshot(data);
        if (Array.isArray(data.enquiries)) setEnquiries(data.enquiries);
      }
    } catch {
      // ignore
    }
  }, [applySnapshot]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = await res.json();
        if (active && data.authenticated) {
          setUnlocked(true);
          await loadAdminStore();
        }
      } catch {
        // ignore
      } finally {
        if (active) setCheckingAuth(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [loadAdminStore]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setAuthError(err.error || "Invalid PIN.");
      } else {
        setUnlocked(true);
        setPin("");
        await loadAdminStore();
      }
    } catch {
      setAuthError("Unable to verify PIN right now.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setUnlocked(false);
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setter(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const postItem = async (type: string, payload: Record<string, unknown>, successMsg: string) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, payload }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Operation failed", true);
        return false;
      }
      if (data.snapshot) {
        applySnapshot(data.snapshot);
        if (Array.isArray(data.snapshot.enquiries)) setEnquiries(data.snapshot.enquiries);
      }
      showToast(successMsg);
      return true;
    } catch {
      showToast("Network error while saving.", true);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const deleteItem = async (type: string, id: string) => {
    try {
      const res = await fetch(
        `/api/admin/items?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (res.ok && data.snapshot) {
        applySnapshot(data.snapshot);
        if (Array.isArray(data.snapshot.enquiries)) setEnquiries(data.snapshot.enquiries);
        showToast("Item deleted");
      }
    } catch {
      showToast("Failed to delete item", true);
    }
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryItem["status"]) => {
    try {
      const res = await fetch("/api/admin/items", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (res.ok && data.snapshot?.enquiries) {
        setEnquiries(data.snapshot.enquiries);
        showToast(`Marked enquiry as ${status}`);
      }
    } catch {
      showToast("Could not update status", true);
    }
  };

  const inputClass =
    "w-full border border-zinc-800 bg-[#08080b] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-red-500 focus:outline-none";

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#070709] text-zinc-100">
        <Navbar division="ventures" />
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-red-500" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#070709] text-zinc-100">
        <Navbar division="ventures" />
        <section className="mx-auto max-w-md px-5 py-24">
          <div className="clip-bevel border border-zinc-800 bg-[#101014] p-9 text-center space-y-5 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-red-500/40 bg-red-600/10 text-red-500">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
              CLIENT ADMIN
            </h1>
            <p className="text-xs leading-relaxed text-zinc-400">
              Server-verified portal for Red Jewels Ventures Pvt. Ltd. (Demo PIN:{" "}
              <code className="bg-zinc-800 px-1.5 py-0.5 font-mono-tech text-red-400">2026</code>)
            </p>
            {authError && (
              <p className="border border-red-500/30 bg-red-600/10 px-3 py-2 text-xs text-red-300">
                {authError}
              </p>
            )}
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter Access PIN"
                className="font-mono-tech w-full border border-zinc-800 bg-[#08080b] px-4 py-3 text-center text-xs tracking-widest text-white focus:border-red-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="clip-bevel-sm inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-500 disabled:opacity-60"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Unlock Admin"}
              </button>
            </form>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar division="ventures" />

      <section className="py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <VizzHeading
              eyebrow="SERVER-SYNCED MANAGEMENT"
              lightText="VENTURES"
              boldText="ADMIN"
              subtitle="MANAGE ENQUIRIES, PROJECTS, ACHIEVEMENTS, SEASONS &amp; GALLERY"
            />
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => postItem("reset", {}, "Restored default demo content")}
                className="font-mono-tech inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-300 transition hover:border-red-500 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="font-mono-tech inline-flex items-center gap-2 border border-zinc-800 bg-[#0b0b0f] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400 transition hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                Lock
              </button>
            </div>
          </div>

          {toast && (
            <div
              className={`mt-6 flex items-center gap-2.5 border px-4 py-3 text-xs font-medium ${
                toast.error
                  ? "border-red-500/40 bg-red-600/10 text-red-300"
                  : "border-zinc-700 bg-[#101014] text-zinc-200"
              }`}
            >
              {toast.error ? (
                <AlertCircle className="h-4 w-4 text-red-400" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-red-500" />
              )}
              <span>{toast.msg}</span>
            </div>
          )}

          {/* Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 border-y border-zinc-800 py-5">
            {[
              { id: "enquiries", label: `Enquiries (${enquiries.length})` },
              { id: "gallery", label: `Gallery (${gallery.length})` },
              { id: "project", label: `Projects (${projects.length})` },
              { id: "achievement", label: `Achievements (${achievements.length})` },
              { id: "season", label: `Seasons (${seasons.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as AdminTab)}
                className={`font-mono-tech px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition ${
                  tab === t.id
                    ? "bg-red-600 text-white"
                    : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "enquiries" && (
            <div className="mt-8 space-y-4">
              {enquiries.length === 0 ? (
                <div className="border border-zinc-800 bg-[#101014] py-16 text-center">
                  <Inbox className="mx-auto h-8 w-8 text-zinc-600" />
                  <p className="mt-3 text-sm text-zinc-400">
                    No enquiries submitted yet. Submissions from Contact, Trial, and Construction
                    Quote forms appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="border border-zinc-800 bg-[#101014] p-6 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono-tech inline-block border border-red-500/35 bg-red-600/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-red-400">
                            {enq.division}
                          </span>
                          <h3 className="font-display mt-2 text-base font-bold text-white">
                            {enq.name}
                          </h3>
                          <p className="font-mono-tech text-[11px] text-zinc-400">
                            {[enq.phone, enq.email].filter(Boolean).join(" · ") || "No contact info"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteItem("enquiry", enq.id)}
                          className="p-2 text-zinc-500 hover:text-red-400"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="text-sm text-zinc-300">{enq.message}</p>

                      {enq.meta && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {Object.entries(enq.meta).map(([k, v]) => (
                            <span
                              key={k}
                              className="font-mono-tech bg-zinc-900 border border-zinc-800 px-2.5 py-1 text-[10px] text-zinc-300"
                            >
                              {k}: {v}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
                        <span className="font-mono-tech text-[10px] text-zinc-500">
                          {new Date(enq.createdAt).toLocaleString()}
                        </span>
                        <div className="flex gap-1.5">
                          {(["New", "Contacted", "Resolved"] as const).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => updateEnquiryStatus(enq.id, st)}
                              className={`font-mono-tech px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                                enq.status === st
                                  ? "bg-red-600 text-white"
                                  : "bg-zinc-900 text-zinc-400 hover:text-white"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab !== "enquiries" && (
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 border border-zinc-800 bg-[#101014] p-7">
                {tab === "gallery" && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const ok = await postItem(
                        "gallery",
                        {
                          division: gDivision,
                          title: gTitle,
                          category: gCategory,
                          date: new Date().toISOString().slice(0, 10),
                          location: gLocation,
                          image: gImage,
                          description: gDesc,
                        },
                        "Gallery item published"
                      );
                      if (ok) {
                        setGTitle("");
                        setGDesc("");
                      }
                    }}
                    className="space-y-4"
                  >
                    <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                      Add Gallery Item
                    </h3>
                    <select
                      value={gDivision}
                      onChange={(e) =>
                        setGDivision(e.target.value as "mens" | "womens" | "constructions")
                      }
                      className={inputClass}
                    >
                      <option value="mens">Men&apos;s Football Academy</option>
                      <option value="womens">Women&apos;s Football Academy (RFA)</option>
                      <option value="constructions">Red Jewels Constructions</option>
                    </select>
                    <input
                      required
                      value={gTitle}
                      onChange={(e) => setGTitle(e.target.value)}
                      placeholder="Title"
                      className={inputClass}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        value={gCategory}
                        onChange={(e) => setGCategory(e.target.value)}
                        placeholder="Category"
                        className={inputClass}
                      />
                      <input
                        value={gLocation}
                        onChange={(e) => setGLocation(e.target.value)}
                        placeholder="Location"
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono-tech block text-[10px] uppercase tracking-widest text-zinc-400">
                        Upload Image or Paste Path
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setGImage)}
                        className="block w-full text-xs text-zinc-400"
                      />
                      <input
                        value={gImage}
                        onChange={(e) => setGImage(e.target.value)}
                        placeholder="/images/photos/..."
                        className={inputClass}
                      />
                    </div>
                    <textarea
                      required
                      rows={3}
                      value={gDesc}
                      onChange={(e) => setGDesc(e.target.value)}
                      placeholder="Description..."
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="clip-bevel-sm font-mono-tech inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                    >
                      <Plus className="h-4 w-4" />
                      Publish to Gallery
                    </button>
                  </form>
                )}

                {tab === "project" && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const ok = await postItem(
                        "project",
                        {
                          title: pTitle,
                          category: pCategory,
                          location: pLocation,
                          status: pStatus,
                          area: pArea,
                          year: pYear,
                          image: pImage,
                          summary: pSummary,
                        },
                        "Construction project added & synced"
                      );
                      if (ok) {
                        setPTitle("");
                        setPSummary("");
                      }
                    }}
                    className="space-y-4"
                  >
                    <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                      Add Construction Project
                    </h3>
                    <input
                      required
                      value={pTitle}
                      onChange={(e) => setPTitle(e.target.value)}
                      placeholder="Project Title"
                      className={inputClass}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={pCategory}
                        onChange={(e) =>
                          setPCategory(
                            e.target.value as
                              | "Residential"
                              | "Commercial"
                              | "Sports Infrastructure"
                              | "Structural Civil"
                          )
                        }
                        className={inputClass}
                      >
                        <option>Commercial</option>
                        <option>Residential</option>
                        <option>Sports Infrastructure</option>
                        <option>Structural Civil</option>
                      </select>
                      <select
                        value={pStatus}
                        onChange={(e) =>
                          setPStatus(e.target.value as "Completed" | "Ongoing" | "Upcoming")
                        }
                        className={inputClass}
                      >
                        <option>Ongoing</option>
                        <option>Completed</option>
                        <option>Upcoming</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <input
                        value={pLocation}
                        onChange={(e) => setPLocation(e.target.value)}
                        placeholder="Location"
                        className={inputClass}
                      />
                      <input
                        value={pArea}
                        onChange={(e) => setPArea(e.target.value)}
                        placeholder="Area (sq.ft)"
                        className={inputClass}
                      />
                      <input
                        value={pYear}
                        onChange={(e) => setPYear(e.target.value)}
                        placeholder="Year"
                        className={inputClass}
                      />
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setPImage)}
                      className="block w-full text-xs text-zinc-400"
                    />
                    <textarea
                      required
                      rows={3}
                      value={pSummary}
                      onChange={(e) => setPSummary(e.target.value)}
                      placeholder="Project scope & engineering summary..."
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="clip-bevel-sm font-mono-tech inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                    >
                      <Plus className="h-4 w-4" />
                      Add Project
                    </button>
                  </form>
                )}

                {tab === "achievement" && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const ok = await postItem(
                        "achievement",
                        {
                          division: aDivision,
                          year: aYear,
                          title: aTitle,
                          competition: aComp,
                          detail: aDetail,
                          image: aImage,
                        },
                        "Achievement published & synced"
                      );
                      if (ok) {
                        setATitle("");
                        setAComp("");
                        setADetail("");
                      }
                    }}
                    className="space-y-4"
                  >
                    <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                      Add Academy Achievement
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={aDivision}
                        onChange={(e) => setADivision(e.target.value as "mens" | "womens")}
                        className={inputClass}
                      >
                        <option value="mens">Men&apos;s Football Academy</option>
                        <option value="womens">Women&apos;s Football Academy (RFA)</option>
                      </select>
                      <input
                        value={aYear}
                        onChange={(e) => setAYear(e.target.value)}
                        placeholder="Year"
                        className={inputClass}
                      />
                    </div>
                    <input
                      required
                      value={aTitle}
                      onChange={(e) => setATitle(e.target.value)}
                      placeholder="Achievement Title"
                      className={inputClass}
                    />
                    <input
                      required
                      value={aComp}
                      onChange={(e) => setAComp(e.target.value)}
                      placeholder="Competition / League"
                      className={inputClass}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setAImage)}
                      className="block w-full text-xs text-zinc-400"
                    />
                    <textarea
                      required
                      rows={3}
                      value={aDetail}
                      onChange={(e) => setADetail(e.target.value)}
                      placeholder="Details..."
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="clip-bevel-sm font-mono-tech inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                    >
                      <Plus className="h-4 w-4" />
                      Publish Achievement
                    </button>
                  </form>
                )}

                {tab === "season" && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const ok = await postItem(
                        "season",
                        {
                          division: sDivision,
                          season: sSeason,
                          squad: sSquad,
                          league: sLeague,
                          played: Number(sPlayed),
                          won: Number(sWon),
                          drawn: Number(sDrawn),
                          lost: Number(sLost),
                          goalsFor: Number(sGoals),
                          position: sPos,
                          highlight: sHighlight,
                        },
                        "Season record added"
                      );
                      if (ok) {
                        setSSquad("");
                        setSLeague("");
                        setSHighlight("");
                      }
                    }}
                    className="space-y-4"
                  >
                    <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                      Add Season Record
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={sDivision}
                        onChange={(e) => setSDivision(e.target.value as "mens" | "womens")}
                        className={inputClass}
                      >
                        <option value="mens">Men&apos;s Football Academy</option>
                        <option value="womens">Women&apos;s Football Academy (RFA)</option>
                      </select>
                      <input
                        value={sSeason}
                        onChange={(e) => setSSeason(e.target.value)}
                        placeholder="Season (e.g. 2026–27)"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        required
                        value={sSquad}
                        onChange={(e) => setSSquad(e.target.value)}
                        placeholder="Squad (e.g. U17 Academy)"
                        className={inputClass}
                      />
                      <input
                        required
                        value={sLeague}
                        onChange={(e) => setSLeague(e.target.value)}
                        placeholder="Competition / League"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      <input
                        type="number"
                        value={sPlayed}
                        onChange={(e) => setSPlayed(e.target.value)}
                        placeholder="P"
                        className={inputClass}
                      />
                      <input
                        type="number"
                        value={sWon}
                        onChange={(e) => setSWon(e.target.value)}
                        placeholder="W"
                        className={inputClass}
                      />
                      <input
                        type="number"
                        value={sDrawn}
                        onChange={(e) => setSDrawn(e.target.value)}
                        placeholder="D"
                        className={inputClass}
                      />
                      <input
                        type="number"
                        value={sLost}
                        onChange={(e) => setSLost(e.target.value)}
                        placeholder="L"
                        className={inputClass}
                      />
                      <input
                        type="number"
                        value={sGoals}
                        onChange={(e) => setSGoals(e.target.value)}
                        placeholder="GF"
                        className={inputClass}
                      />
                    </div>
                    <input
                      value={sPos}
                      onChange={(e) => setSPos(e.target.value)}
                      placeholder="Finish (e.g. Champions)"
                      className={inputClass}
                    />
                    <input
                      value={sHighlight}
                      onChange={(e) => setSHighlight(e.target.value)}
                      placeholder="Season Highlight"
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="clip-bevel-sm font-mono-tech inline-flex w-full items-center justify-center gap-2 bg-red-600 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-500"
                    >
                      <Plus className="h-4 w-4" />
                      Save Season Record
                    </button>
                  </form>
                )}
              </div>

              <div className="lg:col-span-6 space-y-3">
                <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                  {tab === "gallery" && `Gallery Entries (${gallery.length})`}
                  {tab === "project" && `Construction Projects (${projects.length})`}
                  {tab === "achievement" && `Academy Achievements (${achievements.length})`}
                  {tab === "season" && `Season Records (${seasons.length})`}
                </h3>
                <div className="max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
                  {tab === "gallery" &&
                    gallery.map((g) => (
                      <div
                        key={g.id}
                        className="flex items-center justify-between gap-3 border border-zinc-800 bg-[#101014] p-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={g.image}
                            alt={g.title}
                            className="h-12 w-16 border border-zinc-800 object-cover"
                          />
                          <div>
                            <p className="font-mono-tech text-[10px] uppercase tracking-widest text-red-400">
                              {g.division} · {g.category}
                            </p>
                            <p className="text-xs font-semibold text-white">{g.title}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteItem("gallery", g.id)}
                          className="p-2 text-zinc-500 hover:text-red-400"
                          aria-label="Delete item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}

                  {tab === "project" &&
                    projects.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-3 border border-zinc-800 bg-[#101014] p-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.title}
                            className="h-12 w-16 border border-zinc-800 object-cover"
                          />
                          <div>
                            <p className="font-mono-tech text-[10px] uppercase tracking-widest text-red-400">
                              {p.category} · {p.status}
                            </p>
                            <p className="text-xs font-semibold text-white">{p.title}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteItem("project", p.id)}
                          className="p-2 text-zinc-500 hover:text-red-400"
                          aria-label="Delete project"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}

                  {tab === "achievement" &&
                    achievements.map((a) => (
                      <div
                        key={a.id}
                        className="flex items-center justify-between gap-3 border border-zinc-800 bg-[#101014] p-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={a.image}
                            alt={a.title}
                            className="h-12 w-16 border border-zinc-800 object-cover"
                          />
                          <div>
                            <p className="font-mono-tech text-[10px] uppercase tracking-widest text-red-400">
                              {a.division} · {a.year}
                            </p>
                            <p className="text-xs font-semibold text-white">{a.title}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteItem("achievement", a.id)}
                          className="p-2 text-zinc-500 hover:text-red-400"
                          aria-label="Delete achievement"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}

                  {tab === "season" &&
                    seasons.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-3 border border-zinc-800 bg-[#101014] p-3.5"
                      >
                        <div>
                          <p className="font-mono-tech text-[10px] uppercase tracking-widest text-red-400">
                            {s.division} · {s.season} · {s.position}
                          </p>
                          <p className="text-xs font-semibold text-white">
                            {s.squad} — {s.league}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteItem("season", s.id)}
                          className="p-2 text-zinc-500 hover:text-red-400"
                          aria-label="Delete season"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
