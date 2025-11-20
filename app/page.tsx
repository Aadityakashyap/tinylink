"use client";

import { useEffect, useMemo, useState } from "react";
import LinkForm from "@/components/LinkForm";
import LinksTableResponsive from "@/components/LinksTableResponsive";

type LinkItem = {
  id: string;
  code: string;
  url: string;
  totalClicks: number;
  lastClicked: string | null;
  createdAt: string;
};

const DashboardPage = () => {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/links");
      if (!res.ok) throw new Error(`Failed to load: ${res.status}`);
      const data = await res.json();
      setLinks(data);
    } catch (e: any) {
      setError(e.message ?? "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return links;
    return links.filter(
      (l) => l.code.toLowerCase().includes(q) || l.url.toLowerCase().includes(q)
    );
  }, [links, query]);

  const onCreated = () => load();

  const onDelete = async (code: string) => {
    try {
      const res = await fetch(`/api/links/${code}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
      await load();
    } catch (e: any) {
      alert(e.message ?? "Delete failed");
    }
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Dashboard
        </h1>
        <input
          type="search"
          placeholder="Search by code or URL"
          className="w-full sm:w-72 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6 transition-colors duration-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
          Add a new link
        </h2>
        <LinkForm onCreated={onCreated} />
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6 transition-colors duration-200">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
          All links
        </h2>
        {loading && (
          <p className="text-gray-500 dark:text-gray-400">Loading…</p>
        )}
        {error && (
          <p className="text-red-600 dark:text-red-400">Error: {error}</p>
        )}
        {!loading && filtered.length === 0 && (
          <p className="text-gray-500 dark:text-gray-400">
            No links yet. Add one above.
          </p>
        )}
        {!loading && filtered.length > 0 && (
          <LinksTableResponsive links={filtered} onDelete={onDelete} />
        )}
      </div>
    </section>
  );
};

export default DashboardPage;
