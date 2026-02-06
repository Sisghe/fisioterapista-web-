import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Container } from "@/components/container";
import { mdxComponents } from "@/components/mdx";
import { getAllServices, getServiceBySlug } from "@/lib/mdx";

export async function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return {};
  }
  return {
    title: service.meta.title,
    description: service.meta.excerpt
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    notFound();
  }

  return (
    <main className="section-pad">
      <Container>
        <article className="prose prose-slate max-w-none">
          <h1>{service.meta.title}</h1>
          <p className="lead">{service.meta.excerpt}</p>
          <MDXRemote
            source={service.content}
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
