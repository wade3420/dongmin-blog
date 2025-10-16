import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";

const MOCK_CONTENT: Record<string, { title: string; body: string }> = {
  "getting-started": {
    title: "Getting started with the Dongmin blog",
    body: `# Hello world\n\nThis is a placeholder post rendered with **React Markdown**.\n\n- [x] App router enabled\n- [x] Tailwind CSS configured\n- [ ] API wiring\n\n\`\`\`ts
console.log("Stay tuned for the fully automated experience");
\`\`\`
`
  }
};

export async function generateStaticParams() {
  return Object.keys(MOCK_CONTENT).map((slug) => ({ slug }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = MOCK_CONTENT[params.slug];

  if (!post) {
    notFound();
  }

  return (
    <main className="prose prose-slate mx-auto max-w-3xl px-6 py-16 dark:prose-invert">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
      >
        {post.body}
      </ReactMarkdown>
    </main>
  );
}
