"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Inbox,
  Loader2,
  LogOut,
  Mail,
  MessageSquarePlus,
  Phone,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import {
  ENQUIRY_PRIORITIES,
  ENQUIRY_STATUSES,
  PRIORITY_META,
  SERVICE_OPTIONS,
  STATUS_META,
  type EnquiryPriority,
  type EnquiryStatus,
} from "@/lib/constants";
import { BrandMark } from "./BrandMark";

export interface EnquiryNote {
  id: number;
  adminName: string;
  noteText: string;
  createdAt: string;
}

export interface EnquiryItem {
  id: number;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string;
  budgetRange: string | null;
  timeline: string | null;
  subject: string;
  message: string;
  status: EnquiryStatus;
  priority: EnquiryPriority;
  notesCount?: number;
  notes?: EnquiryNote[];
  respondedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface Stats {
  total: number;
  new: number;
  inReview: number;
  quoted: number;
  resolved: number;
  archived: number;
  urgent: number;
}

interface AdminInfo {
  id: number;
  username: string;
  displayName: string;
  role: string;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function AdminDashboardClient({ admin }: { admin: AdminInfo }) {
  const router = useRouter();

  const [items, setItems] = useState<EnquiryItem[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    new: 0,
    inReview: 0,
    quoted: 0,
    resolved: 0,
    archived: 0,
    urgent: 0,
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalFiltered, setTotalFiltered] = useState(0);

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [sort, setSort] = useState<string>("newest");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(
    null
  );

  // Selected drawer state
  const [selected, setSelected] = useState<EnquiryItem | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [notes, setNotes] = useState<EnquiryNote[]>([]);
  const [newNote, setNewNote] = useState("");
  const [addingNote, setAddingNote] = useState(false);

  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>("new");
  const [draftPriority, setDraftPriority] = useState<EnquiryPriority>("normal");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const showToast = useCallback((kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
      setPage(1);
    }, 280);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        status: statusFilter,
        priority: priorityFilter,
        service: serviceFilter,
        sort,
        page: String(page),
        limit: "15",
      });
      if (searchQuery) params.set("search", searchQuery);

      const res = await fetch(`/api/admin/enquiries?${params.toString()}`, {
        cache: "no-store",
      });

      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error ?? "Failed to load enquiries.");
      }

      setItems(data.items ?? []);
      setStats(
        data.stats ?? {
          total: 0,
          new: 0,
          inReview: 0,
          quoted: 0,
          resolved: 0,
          archived: 0,
          urgent: 0,
        }
      );
      setTotalPages(data.pagination?.totalPages ?? 1);
      setTotalFiltered(data.pagination?.total ?? 0);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load enquiries."
      );
    } finally {
      setLoading(false);
    }
  }, [
    statusFilter,
    priorityFilter,
    serviceFilter,
    sort,
    page,
    searchQuery,
    router,
  ]);

  useEffect(() => {
    void fetchEnquiries();
  }, [fetchEnquiries]);

  const openDetail = async (item: EnquiryItem) => {
    setSelected(item);
    setDraftStatus(item.status);
    setDraftPriority(item.priority);
    setNotes([]);
    setNewNote("");
    setConfirmDeleteId(null);
    setDetailLoading(true);

    try {
      const res = await fetch(`/api/admin/enquiries/${item.id}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.item) {
        setSelected(data.item);
        setDraftStatus(data.item.status);
        setDraftPriority(data.item.priority);
        setNotes(data.item.notes ?? []);
      }
    } finally {
      setDetailLoading(false);
    }
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: draftStatus,
          priority: draftPriority,
        }),
      });

      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error ?? "Failed to update enquiry.");
      }

      if (data.item) {
        setSelected(data.item);
        setNotes(data.item.notes ?? notes);
      }
      showToast("ok", `Saved status & priority for ${selected.referenceCode}`);
      await fetchEnquiries();
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Failed to save changes."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || newNote.trim().length < 2) return;
    setAddingNote(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selected.id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ noteText: newNote.trim() }),
      });

      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error ?? "Failed to add note.");
      }

      setNotes(data.notes ?? []);
      setNewNote("");
      showToast("ok", "Internal note added");
      await fetchEnquiries();
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Failed to add note."
      );
    } finally {
      setAddingNote(false);
    }
  };

  const handleDelete = async (id: number, refCode: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "DELETE",
      });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error ?? "Delete failed.");
      }

      showToast("ok", `Deleted enquiry ${refCode}`);
      if (selected?.id === id) setSelected(null);
      setConfirmDeleteId(null);
      await fetchEnquiries();
    } catch (err) {
      showToast(
        "err",
        err instanceof Error ? err.message : "Failed to delete enquiry."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleExportCsv = () => {
    const params = new URLSearchParams({
      status: statusFilter,
      priority: priorityFilter,
      service: serviceFilter,
    });
    if (searchQuery) params.set("search", searchQuery);
    window.location.href = `/api/admin/enquiries/export?${params.toString()}`;
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const resetFilters = () => {
    setStatusFilter("all");
    setPriorityFilter("all");
    setServiceFilter("all");
    setSort("newest");
    setSearchInput("");
    setSearchQuery("");
    setPage(1);
  };

  const kpiCards = [
    {
      label: "Total",
      value: stats.total,
      bar: "from-[#06F2FF] to-[#0264E2]",
      onClick: () => {
        setStatusFilter("all");
        setPriorityFilter("all");
        setPage(1);
      },
      active: statusFilter === "all" && priorityFilter === "all",
    },
    {
      label: "New",
      value: stats.new,
      bar: "from-[#06F2FF] to-[#00AFFF]",
      onClick: () => {
        setStatusFilter("new");
        setPriorityFilter("all");
        setPage(1);
      },
      active: statusFilter === "new",
    },
    {
      label: "In Review",
      value: stats.inReview,
      bar: "from-[#00AFFF] to-[#0264E2]",
      onClick: () => {
        setStatusFilter("in_review");
        setPriorityFilter("all");
        setPage(1);
      },
      active: statusFilter === "in_review",
    },
    {
      label: "Quoted",
      value: stats.quoted,
      bar: "from-[#0264E2] to-[#4F46E5]",
      onClick: () => {
        setStatusFilter("quoted");
        setPriorityFilter("all");
        setPage(1);
      },
      active: statusFilter === "quoted",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      bar: "from-[#4F46E5] to-[#662CF9]",
      onClick: () => {
        setStatusFilter("resolved");
        setPriorityFilter("all");
        setPage(1);
      },
      active: statusFilter === "resolved",
    },
    {
      label: "Urgent Open",
      value: stats.urgent,
      bar: "from-[#662CF9] to-[#7905C2]",
      onClick: () => {
        setStatusFilter("all");
        setPriorityFilter("urgent");
        setPage(1);
      },
      active: priorityFilter === "urgent",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f9fc]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#e2eaf5] bg-white/95 backdrop-blur-md">
        <div className="h-[3px] w-full bg-brand-gradient-h" />
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <BrandMark href="/" size="sm" showSubtitle={false} />
            <span className="hidden h-5 w-px bg-[#e2eaf5] sm:inline-block" />
            <div className="hidden items-center gap-1.5 rounded-full border border-[#dce8f8] bg-[#f7faff] px-3 py-1 text-[11px] font-semibold text-[#0264E2] sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00AFFF]" />
              Enquiry Console
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full border border-[#e2eaf5] bg-white px-3.5 py-2 text-xs font-semibold text-[#3a4a63] transition hover:border-[#00AFFF] hover:text-[#0264E2] sm:inline-flex"
            >
              View Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <div className="hidden items-center gap-2 rounded-full border border-[#e2eaf5] bg-[#fafcff] px-3.5 py-1.5 text-xs md:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-semibold text-[#031430]">
                {admin.username}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e2eaf5] bg-white px-3.5 py-2 text-xs font-semibold text-[#3a4a63] transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-60"
            >
              {loggingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LogOut className="h-3.5 w-3.5" />
              )}
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#031430] sm:text-3xl">
              Contact Enquiries
            </h1>
            <p className="mt-1 text-sm text-[#516178]">
              Review, prioritize, annotate, and export incoming hardware project
              leads from{" "}
              <span className="font-mono text-xs text-[#0264E2]">
                involtrix_enquiries
              </span>
              .
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchEnquiries()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dbe5f3] bg-white px-4 py-2 text-xs font-semibold text-[#3a4a63] transition hover:border-[#00AFFF] hover:text-[#0264E2]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-105"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {kpiCards.map((card) => (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className={`relative overflow-hidden rounded-2xl border bg-white p-4 text-left transition ${
                card.active
                  ? "border-[#0264E2]/50 shadow-[0_10px_28px_-14px_rgba(2,100,226,0.3)] ring-2 ring-[#00AFFF]/20"
                  : "border-[#e2eaf5] hover:border-[#00AFFF]/40"
              }`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.bar}`}
              />
              <p className="text-xs font-medium text-[#64748b]">{card.label}</p>
              <p className="mt-1.5 font-display text-3xl font-bold tabular-nums text-[#031430]">
                {card.value}
              </p>
            </button>
          ))}
        </div>

        {/* Filter Toolbar */}
        <div className="mt-6 rounded-2xl border border-[#e2eaf5] bg-white p-4 shadow-2xs">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search ref code, name, email, company, subject..."
                className="w-full rounded-xl border border-[#dbe5f3] bg-[#fafcff] py-2.5 pl-10 pr-3 text-sm text-[#031430] placeholder:text-[#94a3b8] transition focus:border-[#0264E2] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#00AFFF]/12"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-[#dbe5f3] bg-white px-3 py-2.5 text-sm text-[#031430] focus:border-[#0264E2] focus:outline-none"
                aria-label="Filter by status"
              >
                <option value="all">All Statuses</option>
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_META[s].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={priorityFilter}
                onChange={(e) => {
                  setPriorityFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-[#dbe5f3] bg-white px-3 py-2.5 text-sm text-[#031430] focus:border-[#0264E2] focus:outline-none"
                aria-label="Filter by priority"
              >
                <option value="all">All Priorities</option>
                {ENQUIRY_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_META[p].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={serviceFilter}
                onChange={(e) => {
                  setServiceFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-[#dbe5f3] bg-white px-3 py-2.5 text-sm text-[#031430] focus:border-[#0264E2] focus:outline-none"
                aria-label="Filter by service"
              >
                <option value="all">All Services</option>
                {SERVICE_OPTIONS.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-[#dbe5f3] bg-white px-3 py-2.5 text-sm text-[#031430] focus:border-[#0264E2] focus:outline-none"
                aria-label="Sort enquiries"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="priority">Highest priority</option>
                <option value="updated">Recently updated</option>
              </select>
            </div>
          </div>

          {(statusFilter !== "all" ||
            priorityFilter !== "all" ||
            serviceFilter !== "all" ||
            searchQuery) && (
            <div className="mt-3 flex items-center justify-between border-t border-[#f0f4fa] pt-3 text-xs text-[#64748b]">
              <span>
                Showing <strong className="text-[#031430]">{totalFiltered}</strong>{" "}
                matching enquiries
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#0264E2] hover:text-[#662CF9]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Table Card */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#e2eaf5] bg-white shadow-card-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="border-b border-[#e8eff8] bg-[#f8fbff] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">
                <tr>
                  <th className="px-5 py-3.5">Ref ID</th>
                  <th className="px-4 py-3.5">Client</th>
                  <th className="px-4 py-3.5">Service &amp; Subject</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Priority</th>
                  <th className="px-4 py-3.5">Notes</th>
                  <th className="px-4 py-3.5">Submitted</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef3fa]">
                {loading && items.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-16 text-center">
                      <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#0264E2]" />
                      <p className="mt-2 text-sm text-[#64748b]">
                        Loading enquiries...
                      </p>
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-16 text-center">
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1f6fd] text-[#0264E2]">
                        <Inbox className="h-6 w-6" />
                      </span>
                      <p className="mt-3 font-display text-base font-semibold text-[#031430]">
                        No enquiries found
                      </p>
                      <p className="mt-1 text-xs text-[#64748b]">
                        {stats.total === 0
                          ? "Submissions from the Contact Us page will appear here automatically."
                          : "Try adjusting your search or filter criteria."}
                      </p>
                    </td>
                  </tr>
                ) : (
                  items.map((item) => {
                    const sMeta = STATUS_META[item.status] ?? STATUS_META.new;
                    const pMeta =
                      PRIORITY_META[item.priority] ?? PRIORITY_META.normal;
                    return (
                      <tr
                        key={item.id}
                        onClick={() => void openDetail(item)}
                        className="cursor-pointer transition hover:bg-[#f7faff]"
                      >
                        <td className="whitespace-nowrap px-5 py-4">
                          <span className="font-mono text-xs font-semibold text-[#0264E2]">
                            {item.referenceCode}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-semibold text-[#031430]">
                            {item.fullName}
                          </p>
                          <p className="text-xs text-[#64748b]">
                            {item.email}
                            {item.company ? ` · ${item.company}` : ""}
                          </p>
                        </td>
                        <td className="max-w-[260px] px-4 py-4">
                          <p className="truncate font-medium text-[#0f2547]">
                            {item.subject}
                          </p>
                          <p className="truncate text-xs text-[#64748b]">
                            {item.service}
                          </p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${sMeta.bg} ${sMeta.text} ${sMeta.border}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${sMeta.dot}`}
                            />
                            {sMeta.label}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${pMeta.bg} ${pMeta.text} ${pMeta.border}`}
                          >
                            {pMeta.label}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748b]">
                            <StickyNote className="h-3.5 w-3.5 text-[#00AFFF]" />
                            {item.notesCount ?? 0}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-xs text-[#64748b]">
                          {formatDateTime(item.createdAt)}
                        </td>
                        <td
                          className="whitespace-nowrap px-5 py-4 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => void openDetail(item)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#dbe5f3] bg-white px-3 py-1.5 text-xs font-semibold text-[#0264E2] transition hover:border-[#00AFFF] hover:bg-[#f0f7ff]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Inspect
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-[#eef3fa] bg-[#fafcff] px-5 py-3.5 text-xs text-[#64748b]">
            <span>
              Page <strong className="text-[#031430]">{page}</strong> of{" "}
              <strong className="text-[#031430]">{totalPages}</strong> ·{" "}
              {totalFiltered} total
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[#dbe5f3] bg-white px-3 py-1.5 font-semibold text-[#3a4a63] transition hover:border-[#00AFFF] hover:text-[#0264E2] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[#dbe5f3] bg-white px-3 py-1.5 font-semibold text-[#3a4a63] transition hover:border-[#00AFFF] hover:text-[#0264E2] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Slide-over Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-[#031430]/30 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              data-lenis-prevent
              className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={`Enquiry ${selected.referenceCode}`}
            >
              <div className="h-1 w-full bg-brand-gradient-h" />

              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#e8eff8] px-6 py-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0264E2]">
                      {selected.referenceCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText("ref", selected.referenceCode)}
                      className="text-[#94a3b8] transition hover:text-[#0264E2]"
                      aria-label="Copy reference code"
                    >
                      {copiedKey === "ref" ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#031430]">
                    {selected.subject}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-[#e2eaf5] p-2 text-[#516178] transition hover:border-[#00AFFF] hover:text-[#031430]"
                  aria-label="Close detail drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                {/* Contact Card */}
                <div className="rounded-2xl border border-[#e5edf7] bg-[#f8fbff] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-bold text-[#031430]">
                        {selected.fullName}
                      </p>
                      <div className="mt-2 space-y-1.5 text-xs text-[#475871]">
                        <p className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 text-[#00AFFF]" />
                          <a
                            href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject} [${selected.referenceCode}]`)}`}
                            className="font-medium text-[#0264E2] hover:underline"
                          >
                            {selected.email}
                          </a>
                        </p>
                        {selected.phone && (
                          <p className="flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5 text-[#0264E2]" />
                            <span>{selected.phone}</span>
                          </p>
                        )}
                        {selected.company && (
                          <p className="flex items-center gap-2">
                            <Building2 className="h-3.5 w-3.5 text-[#662CF9]" />
                            <span>{selected.company}</span>
                          </p>
                        )}
                        <p className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-[#7905C2]" />
                          <span>Submitted {formatDateTime(selected.createdAt)}</span>
                        </p>
                      </div>
                    </div>
                    <a
                      href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject} [${selected.referenceCode}]`)}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#0264E2] ring-1 ring-[#dce8f8] transition hover:bg-[#eef5ff]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Reply via Email
                    </a>
                  </div>
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#e8eff8] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                      Service
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#031430]">
                      {selected.service}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e8eff8] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                      Budget
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#031430]">
                      {selected.budgetRange || "Not specified"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#e8eff8] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                      Timeline
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#031430]">
                      {selected.timeline || "Not specified"}
                    </p>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
                    Project Brief
                  </h3>
                  <div className="mt-2 whitespace-pre-wrap rounded-2xl border border-[#e5edf7] bg-white p-4 text-sm leading-relaxed text-[#1e2f4d]">
                    {selected.message}
                  </div>
                </div>

                {/* Status & Priority */}
                <div className="space-y-4 rounded-2xl border border-[#e2eaf5] bg-[#fafcff] p-5">
                  <h3 className="font-display text-sm font-bold text-[#031430]">
                    Triage Controls
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#475871]">
                        Status
                      </label>
                      <select
                        value={draftStatus}
                        onChange={(e) =>
                          setDraftStatus(e.target.value as EnquiryStatus)
                        }
                        className="w-full rounded-xl border border-[#dbe5f3] bg-white px-3 py-2.5 text-sm font-medium text-[#031430] focus:border-[#0264E2] focus:outline-none"
                      >
                        {ENQUIRY_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {STATUS_META[s].label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#475871]">
                        Priority
                      </label>
                      <select
                        value={draftPriority}
                        onChange={(e) =>
                          setDraftPriority(e.target.value as EnquiryPriority)
                        }
                        className="w-full rounded-xl border border-[#dbe5f3] bg-white px-3 py-2.5 text-sm font-medium text-[#031430] focus:border-[#0264E2] focus:outline-none"
                      >
                        {ENQUIRY_PRIORITIES.map((p) => (
                          <option key={p} value={p}>
                            {PRIORITY_META[p].label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSave()}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2 text-xs font-semibold text-white shadow-brand-glow transition hover:brightness-105 disabled:opacity-60"
                    >
                      {saving ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Save className="h-3.5 w-3.5" />
                      )}
                      Save Status &amp; Priority
                    </button>
                  </div>
                </div>

                {/* Threaded Internal Notes */}
                <div className="space-y-3 rounded-2xl border border-[#e2eaf5] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[#031430]">
                      <StickyNote className="h-4 w-4 text-[#0264E2]" />
                      Internal Notes ({notes.length})
                    </h3>
                    {detailLoading && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0264E2]" />
                    )}
                  </div>

                  <form onSubmit={handleAddNote} className="space-y-2.5">
                    <textarea
                      rows={2}
                      maxLength={2000}
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add a timestamped internal note (NDA sent, BOM reviewed, quote shared...)"
                      className="w-full rounded-xl border border-[#dbe5f3] bg-[#fafcff] px-3.5 py-2.5 text-sm text-[#031430] placeholder:text-[#94a3b8] focus:border-[#0264E2] focus:bg-white focus:outline-none"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={addingNote || newNote.trim().length < 2}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d6e3f5] bg-white px-4 py-1.5 text-xs font-semibold text-[#0264E2] transition hover:border-[#00AFFF] hover:bg-[#f0f7ff] disabled:opacity-50"
                      >
                        {addingNote ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <MessageSquarePlus className="h-3.5 w-3.5" />
                        )}
                        Add Note
                      </button>
                    </div>
                  </form>

                  {notes.length > 0 && (
                    <div className="space-y-2.5 border-t border-[#eef3fa] pt-3">
                      {notes.map((n) => (
                        <div
                          key={n.id}
                          className="rounded-xl border border-[#e9eff8] bg-[#f8fbff] p-3"
                        >
                          <div className="flex items-center justify-between text-[11px] text-[#64748b]">
                            <span className="font-semibold text-[#0f2547]">
                              {n.adminName}
                            </span>
                            <span>{formatDateTime(n.createdAt)}</span>
                          </div>
                          <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-[#3a4a63]">
                            {n.noteText}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between border-t border-[#e8eff8] bg-[#fafcff] px-6 py-4">
                {confirmDeleteId === selected.id ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-rose-700">
                      Delete permanently?
                    </span>
                    <button
                      type="button"
                      disabled={deletingId === selected.id}
                      onClick={() =>
                        void handleDelete(selected.id, selected.referenceCode)
                      }
                      className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
                    >
                      {deletingId === selected.id ? "Deleting..." : "Yes, Delete"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="rounded-lg border border-[#dbe5f3] bg-white px-3 py-1.5 text-xs font-semibold text-[#475871]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selected.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete Enquiry
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-[#dbe5f3] bg-white px-5 py-2 text-xs font-semibold text-[#3a4a63] transition hover:border-[#00AFFF]"
                >
                  Close
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className={`fixed bottom-6 right-6 z-[60] flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-lg ${
              toast.kind === "ok"
                ? "border-cyan-200 bg-white text-[#031430]"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {toast.kind === "ok" ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-gradient text-white">
                <Check className="h-3 w-3" />
              </span>
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-600" />
            )}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
