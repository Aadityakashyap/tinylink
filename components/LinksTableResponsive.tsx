"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import { withEllipsis } from "@/lib/utils";
import DeleteModal from "./DeleteModal";

const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? "";

type LinkItem = {
  id: string;
  code: string;
  url: string;
  totalClicks: number;
  lastClicked: string | null;
  createdAt: string;
};

const LinksTableResponsive = ({
  links,
  onDelete,
}: {
  links: LinkItem[];
  onDelete: (code: string) => void;
}) => {
  const [confirmCode, setConfirmCode] = useState<string | null>(null);

  return (
    <div>
      <div className="hidden md:block overflow-x-auto rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors duration-200">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800 text-left border-b border-gray-200 dark:border-gray-700">
              <th className="py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                Short code
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                Target URL
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                Total clicks
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                Last clicked
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {links.map((l, index) => {
              const shortUrl = `${BASE}/${l.code}`;
              return (
                <tr
                  key={`${index}_${l.id}`}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors duration-150"
                >
                  <td className="py-3 px-4">
                    <a
                      href={`/code/${l.code}`}
                      className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      {l.code}
                    </a>
                    <div className="text-gray-500 dark:text-gray-400 text-xs">
                      {shortUrl}
                    </div>
                  </td>
                  <td className="py-3 px-4 max-w-[360px]">
                    <a
                      href={l.url}
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                      target="_blank"
                      rel="noreferrer"
                      title={l.url}
                    >
                      {withEllipsis(l.url, 30)}
                    </a>
                  </td>
                  <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                    {l.totalClicks}
                  </td>
                  <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                    {l.lastClicked
                      ? new Date(l.lastClicked).toLocaleString()
                      : "—"}
                  </td>
                  <td className="py-3 px-4 flex flex-wrap gap-2">
                    <CopyButton text={shortUrl} />
                    <button
                      className="rounded-lg bg-red-600 text-white px-3 py-1 shadow-sm hover:bg-red-700 transition-colors duration-150"
                      onClick={() => setConfirmCode(l.code)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 md:hidden">
        {links.map((l, index) => {
          const shortUrl = `${BASE}/${l.code}`;
          return (
            <div
              key={`${index}_${l.id}`}
              className="rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4"
            >
              <div className="flex justify-between items-center mb-2">
                <a
                  href={`/code/${l.code}`}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  {l.code}
                </a>
                <CopyButton text={shortUrl} />
              </div>
              <div className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                <span className="font-medium">URL:</span>{" "}
                <a
                  href={l.url}
                  className="text-blue-600 dark:text-blue-400 hover:underline wrap-break-word"
                  target="_blank"
                  rel="noreferrer"
                >
                  {withEllipsis(l.url, 30)}
                </a>
              </div>
              <div className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-medium">Clicks:</span> {l.totalClicks}
              </div>
              <div className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-medium">Last clicked:</span>{" "}
                {l.lastClicked ? new Date(l.lastClicked).toLocaleString() : "—"}
              </div>
              <button
                className="mt-3 w-full bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
                onClick={() => setConfirmCode(l.code)}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>

      {confirmCode && (
        <DeleteModal
          code={confirmCode}
          onCancel={() => setConfirmCode(null)}
          onConfirm={() => {
            onDelete(confirmCode);
            setConfirmCode(null);
          }}
        />
      )}
    </div>
  );
};

export default LinksTableResponsive;
