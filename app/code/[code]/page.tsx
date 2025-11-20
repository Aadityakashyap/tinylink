import ClickChart from "@/components/ClickChart";
import { connectDB } from "@/lib/mongoose";
import Link, { ILink } from "@/models/Link";

export const dynamic = "force-dynamic";

const CodeStatsPage = async ({ params }: { params: { code: string } }) => {
  const { code } = await params;
  await connectDB();

  const link = await Link.findOne({ code }).lean<ILink>();

  if (!link) {
    return (
      <section className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">
          Not found
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          No link found for code "{code}".
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
        Stats for "{link.code}"
      </h1>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6 transition-colors duration-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Details
          </h2>
          <dl className="space-y-3">
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Short code</dt>
              <dd className="font-mono text-gray-900 dark:text-gray-100">
                {link.code}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Target URL</dt>
              <dd>
                <a
                  href={link.url}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline wrap-break-word"
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.url}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Total clicks</dt>
              <dd className="text-gray-900 dark:text-gray-100">
                {link.totalClicks}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Last clicked</dt>
              <dd className="text-gray-900 dark:text-gray-100">
                {link.lastClicked
                  ? new Date(link.lastClicked).toLocaleString()
                  : "—"}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Created</dt>
              <dd className="text-gray-900 dark:text-gray-100">
                {new Date(link.createdAt).toLocaleString()}
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md p-6 transition-colors duration-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Quick actions
          </h2>
          <div className="flex gap-3 mb-4">
            <a
              href={`/${link.code}`}
              className="rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2 font-medium shadow-sm hover:bg-indigo-700 dark:hover:bg-indigo-400 transition-colors duration-200"
            >
              Visit redirect
            </a>
            <a
              href="/"
              className="rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              Back to dashboard
            </a>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 max-w-[300px] sm:max-w-full">
            <h2 className="text-lg font-medium mb-3 text-gray-900 dark:text-gray-100">
              Click history
            </h2>
            <ClickChart
              clicks={[
                { date: new Date(link.createdAt).toISOString(), count: 0 },
                ...(link.lastClicked
                  ? [
                      {
                        date: new Date(link.lastClicked).toISOString(),
                        count: link.totalClicks,
                      },
                    ]
                  : []),
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodeStatsPage;
