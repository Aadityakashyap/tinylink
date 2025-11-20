"use client";

import { useState } from "react";
import { isValidCode, isValidUrl } from "@/lib/validation";

const LinkForm = ({ onCreated }: { onCreated: () => void }) => {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!isValidUrl(url)) return "Please enter a valid http(s) URL.";
    if (code && !isValidCode(code)) return "Code must match [A-Za-z0-9]{6,8}.";
    return null;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, code: code || undefined }),
      });
      if (res.status === 409) {
        setError("That code already exists. Try another.");
      } else if (!res.ok) {
        const t = await res.text();
        setError(t || `Failed: ${res.status}`);
      } else {
        setTimeout(() => setSuccess("Link created!"), 3000);
        setUrl("");
        setCode("");
        onCreated();
      }
    } catch (e: any) {
      setError(e.message ?? "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-4 bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 transition-colors duration-200"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            Target URL
          </label>
          <input
            type="url"
            placeholder="https://example.com/docs"
            className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            Custom code (optional)
          </label>
          <input
            type="text"
            placeholder="e.g., docs"
            className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            pattern="^[A-Za-z0-9]{6,8}$"
            title="6–8 letters or digits"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white px-5 py-2 font-medium shadow-sm hover:bg-indigo-700 dark:hover:bg-indigo-400 disabled:opacity-50 transition-all duration-200"
          disabled={loading}
        >
          {loading ? "Creating…" : "Create link"}
        </button>

        {success && (
          <span className="text-green-600 dark:text-green-400 font-medium">
            {success}
          </span>
        )}
        {error && (
          <span className="text-red-600 dark:text-red-400 font-medium">
            {error}
          </span>
        )}
      </div>
    </form>
  );
};

export default LinkForm;
