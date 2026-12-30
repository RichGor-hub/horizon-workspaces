"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ChevronLeft, ChevronRight, LogOut, Mail, Phone, RefreshCw, Search, ShieldCheck } from "lucide-react";
import type { WaitlistStatus, WaitlistStatusFilter } from "@/lib/waitlist-admin-data";

type WaitlistRecord = {
  id: string;
  name: string | null;
  email: string;
  phone: string;
  country: string;
  location: string;
  intended_use: string | null;
  status: WaitlistStatus;
  source: string;
  created_at: string;
};

type WaitlistSummary = {
  total: number;
  pending: number;
  contacted: number;
  converted: number;
  unsubscribed: number;
};

const emptySummary: WaitlistSummary = { total: 0, pending: 0, contacted: 0, converted: 0, unsubscribed: 0 };
const statusOptions: { value: WaitlistStatusFilter; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "contacted", label: "Contacted" },
  { value: "converted", label: "Converted" },
  { value: "unsubscribed", label: "Unsubscribed" }
];

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("en-KE", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

export function WaitlistAdmin({ initialAuthenticated }: { initialAuthenticated: boolean }) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [records, setRecords] = useState<WaitlistRecord[]>([]);
  const [summary, setSummary] = useState<WaitlistSummary>(emptySummary);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<WaitlistStatusFilter>("all");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loginPending, setLoginPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRecords = useCallback(async (nextPage: number, nextSearch: string, nextStatus: WaitlistStatusFilter) => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: String(nextPage), q: nextSearch.trim(), status: nextStatus });
      const response = await fetch(`/api/admin/waitlist?${params.toString()}`, { cache: "no-store" });
      if (response.status === 401) {
        setAuthenticated(false);
        setRecords([]);
        throw new Error("Your admin session has expired. Sign in again.");
      }
      const result = await response.json() as {
        success?: boolean;
        error?: string;
        records?: WaitlistRecord[];
        total?: number;
        totalPages?: number;
        summary?: WaitlistSummary;
      };
      if (!response.ok || !result.success) throw new Error(result.error || "Could not load the waitlist.");
      setRecords(result.records ?? []);
      setTotal(result.total ?? 0);
      setTotalPages(result.totalPages ?? 1);
      setSummary(result.summary ?? emptySummary);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load the waitlist.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    const timer = window.setTimeout(() => {
      void loadRecords(page, search, statusFilter);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [authenticated, loadRecords, page, search, statusFilter]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Unable to sign in.");
      setPassword("");
      setAuthenticated(true);
      setNotice("Signed in securely.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to sign in.");
    } finally {
      setLoginPending(false);
    }
  }

  async function signOut() {
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) throw new Error("Could not end the admin session. Please try again.");
      setAuthenticated(false);
      setRecords([]);
      setSummary(emptySummary);
      setNotice("You have been signed out.");
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not end the admin session.");
    }
  }

  async function updateStatus(id: string, status: WaitlistStatus) {
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/waitlist/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "Could not update registration.");
      setNotice("Registration status updated.");
      await loadRecords(page, search, statusFilter);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update registration.");
    }
  }

  const exportParams = new URLSearchParams({ q: search.trim(), status: statusFilter });
  const exportHref = `/api/admin/waitlist/export?${exportParams.toString()}`;

  return (
    <main className="waitlist-admin-page">
      <div className="waitlist-admin-topbar">
        <Link href="/" className="waitlist-admin-brand"><span className="waitlist-admin-mark">H</span><span><strong>HORIZON</strong><small>WORKSPACES</small></span></Link>
        <Link href="/" className="waitlist-admin-back"><ArrowLeft size={15} /> Back to website</Link>
      </div>

      <div className="waitlist-admin-container">
        {!authenticated ? (
          <section className="waitlist-admin-login">
            <div className="waitlist-admin-kicker"><ShieldCheck size={16} /> PRIVATE ADMIN AREA</div>
            <h1>Waitlist registrations</h1>
            <p>Sign in to view and manage Horizon early-access enquiries. This area is only for authorised administrators.</p>
            <form onSubmit={signIn} className="waitlist-admin-login-form">
              <label htmlFor="waitlist-admin-password">Administrator password</label>
              <input
                id="waitlist-admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
                required
                minLength={16}
                maxLength={1024}
              />
              <button type="submit" disabled={loginPending}>{loginPending ? "Signing in…" : "Sign in securely"}</button>
            </form>
            {error && <p className="waitlist-admin-message error" role="alert">{error}</p>}
            <p className="waitlist-admin-footnote">Your session expires automatically after 8 hours. Never share the admin password.</p>
          </section>
        ) : (
          <>
            <div className="waitlist-admin-heading">
              <div>
                <div className="waitlist-admin-kicker"><ShieldCheck size={16} /> PRIVATE ADMIN AREA</div>
                <h1>Waitlist registrations</h1>
                <p>Review signups and keep track of your follow-ups.</p>
              </div>
              <div className="waitlist-admin-heading-actions">
                <button type="button" className="waitlist-admin-button secondary" onClick={() => void loadRecords(page, search, statusFilter)} disabled={loading}><RefreshCw size={15} /> Refresh</button>
                <button type="button" className="waitlist-admin-button secondary" onClick={() => void signOut()}><LogOut size={15} /> Sign out</button>
              </div>
            </div>

            <div className="waitlist-admin-stats">
              <article><span>Total registrations</span><strong>{summary.total.toLocaleString()}</strong></article>
              <article><span>Awaiting contact</span><strong>{summary.pending.toLocaleString()}</strong></article>
              <article><span>Contacted</span><strong>{summary.contacted.toLocaleString()}</strong></article>
              <article><span>Converted</span><strong>{summary.converted.toLocaleString()}</strong></article>
            </div>

            <section className="waitlist-admin-list-card">
              <div className="waitlist-admin-toolbar">
                <div className="waitlist-admin-search"><Search size={17} /><input aria-label="Search registrations" placeholder="Search name, email, phone or location" value={search} onChange={(event) => { setSearch(event.currentTarget.value); setPage(1); }} /></div>
                <select aria-label="Filter by status" value={statusFilter} onChange={(event) => { setStatusFilter(event.currentTarget.value as WaitlistStatusFilter); setPage(1); }}>
                  {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
                <a href={exportHref} className="waitlist-admin-button export"><ArrowDownToLine size={16} /> Export CSV</a>
              </div>

              {error && <p className="waitlist-admin-message error" role="alert">{error}</p>}
              {notice && <p className="waitlist-admin-message success" role="status">{notice}</p>}

              <div className="waitlist-admin-table-wrap">
                <table className="waitlist-admin-table">
                  <thead><tr><th>Person</th><th>Contact</th><th>Location</th><th>Intended use</th><th>Registered</th><th>Status</th></tr></thead>
                  <tbody>
                    {records.map((record) => (
                      <tr key={record.id}>
                        <td><strong>{record.name || "Name not provided"}</strong><small>#{record.id}</small></td>
                        <td><a href={`mailto:${record.email}`}><Mail size={13} /> {record.email}</a><a href={`tel:${record.phone}`}><Phone size={13} /> {record.phone}</a></td>
                        <td>{record.location}<small>{record.country}</small></td>
                        <td>{record.intended_use || "—"}</td>
                        <td>{formatDate(record.created_at)}</td>
                        <td><select aria-label={`Status for ${record.email}`} value={record.status} onChange={(event) => void updateStatus(record.id, event.currentTarget.value as WaitlistStatus)}>
                          {statusOptions.filter((option) => option.value !== "all").map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                        </select></td>
                      </tr>
                    ))}
                    {!loading && records.length === 0 && <tr><td colSpan={6} className="waitlist-admin-empty">No registrations match these filters.</td></tr>}
                    {loading && <tr><td colSpan={6} className="waitlist-admin-empty">Loading registrations…</td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="waitlist-admin-pagination">
                <span>Showing {records.length ? (page - 1) * 50 + 1 : 0}–{Math.min((page - 1) * 50 + records.length, total)} of {total.toLocaleString()}</span>
                <div><button type="button" aria-label="Previous page" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page <= 1 || loading}><ChevronLeft size={17} /></button><span>Page {page} of {totalPages}</span><button type="button" aria-label="Next page" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={page >= totalPages || loading}><ChevronRight size={17} /></button></div>
              </div>
            </section>
            <p className="waitlist-admin-privacy-note">Registration data is confidential. Use it only to respond to people who consented to Horizon waitlist and service updates.</p>
          </>
        )}
        {!authenticated && notice && <p className="waitlist-admin-message success" role="status">{notice}</p>}
      </div>
      <footer className="waitlist-admin-footer">Horizon Workspaces · Authorised access only</footer>
    </main>
  );
}
