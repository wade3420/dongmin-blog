import Link from "next/link";

const posts = [
  {
    slug: "getting-started",
    title: "Getting started with the Dongmin blog",
    excerpt: "A foundation for building the full blogging experience."
  }
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Welcome to the Dongmin blog platform
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          This project is currently in its bootstrap phase. The following demo data
          highlights the structure that future automated scripts will populate.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-semibold">Latest posts</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-xl font-semibold">
                <Link href={`/posts/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                {post.excerpt}
              </p>
              <Link
                href={`/posts/${post.slug}`}
                className="mt-4 inline-flex text-sm font-medium text-blue-600 hover:underline"
              >
                Read more
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
