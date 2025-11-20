import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header className="border-b bg-white dark:bg-gray-900 dark:border-gray-700 shadow-sm">
      <div className="mx-auto maxw-5xl px-4 py-4 flex items-center justify-between">
        <a
          href="/"
          className="text-xl font-bold text-gray-900 dark:text-gray-100"
        >
          TinyLink
        </a>
        <nav className="flex gap-4 items-center">
          <a
            href="/"
            className="hover:underline text-gray-700 dark:text-gray-300"
          >
            Dashboard
          </a>
          <a
            href="/healthz"
            className="hover:underline text-gray-700 dark:text-gray-300"
          >
            Health
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

export default Header;
