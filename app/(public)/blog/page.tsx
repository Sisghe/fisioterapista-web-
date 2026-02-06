import Link from "next/link";
import { Container } from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { getAllPosts } from "@/lib/mdx";

export const metadata = {
  title: "Blog",
  description: "Articoli informativi e consigli di fisioterapia."
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="section-pad">
      <Container className="space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Blog</h1>
          <p className="mt-2 text-slate-600">
            Approfondimenti per capire meglio il tuo percorso di recupero.
          </p>
        </div>
        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-sand-200 bg-white p-6 shadow-soft"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-brand-600">
                {new Date(post.date).toLocaleDateString("it-IT", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-2 text-slate-600">{post.excerpt}</p>
              {post.tags && post.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
