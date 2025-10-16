import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex h-screen max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-slate-600 dark:text-slate-300">
        The page you are looking for does not exist yet. Please return to the home page
        while the automated builder completes the rest of the experience.
      </p>
      <Link
        href="/"
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-500"
      >
        Go home
      </Link>
    </main>
  );
}
