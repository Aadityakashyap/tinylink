const Footer = () => {
  return (
    <footer className="border-t bg-white dark:bg-gray-900 dark:border-gray-700">
      <div className="mx-auto max-w-5xl px-4 py-4 text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} TinyLink
      </div>
    </footer>
  );
};

export default Footer;
