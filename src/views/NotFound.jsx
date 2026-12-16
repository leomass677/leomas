import Link from "next/link";

const NotFound = () => {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-5xl font-bold text-[#6B6B59] mb-3">404</p>
        <p className="text-[#808080] mb-6">Page not found.</p>
        <Link
          href="/"
          className="inline-flex rounded-full border border-[#6B6B59]/30 px-5 py-2 text-sm font-medium text-[#6B6B59]"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
