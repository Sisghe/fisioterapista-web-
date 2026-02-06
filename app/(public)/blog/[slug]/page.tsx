import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Container } from "@/components/container";
import { mdxComponents } from "@/components/mdx";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {};
  }
  return {
    title: post.meta.title,
    description: post.meta.excerpt
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <main className="section-pad">
      <Container>
        <article className="prose prose-slate max-w-none">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-600">
            {new Date(post.meta.date).toLocaleDateString("it-IT", {
              year: "numeric",
              month: "long",
              day: "numeric"
            })}
          </p>
          <h1>{post.meta.title}</h1>
          <p className="lead">{post.meta.excerpt}</p>
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug]
              }
            }}
          />
        </article>
      </Container>
    </main>
  );
}
