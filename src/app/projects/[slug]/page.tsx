import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeKatex from "rehype-katex";
import remarkGemoji from "remark-gemoji";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { mdxComponents } from "@/components/mdx-components";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article className="max-w-3xl mx-auto px-6 pt-10">
      <nav aria-label="Breadcrumb" className="mb-[18px] flex font-sans text-[11px] text-muted-foreground">
        <Link href="/projects" aria-label="Back to projects" className="inline-flex items-center gap-2.5 hover:underline">
          <span>projects</span>
          <span aria-hidden="true">/</span>
          <span>project</span>
        </Link>
      </nav>
      <header className="mb-7">
        <h1 className="text-4xl sm:text-[40px] leading-[1.15] font-normal tracking-[-1px]">
          {project.title}
        </h1>

        <p className="mt-[11px] text-[15px] leading-normal text-muted-foreground">
          {project.description}
        </p>
      </header>
      {project.url && (
        <p className="mb-4 text-sm">
          <a href={project.url} target="_blank" rel="noreferrer" className="text-accent-purple underline underline-offset-[3px]">
            View source on GitHub <span aria-hidden="true">↗</span>
          </a>
        </p>
      )}
      <div className="prose max-w-[660px] text-base leading-[1.65]">
        <MDXRemote
          source={project.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm, remarkGemoji, remarkMath],
              rehypePlugins: [rehypeKatex],
            },
          }}
        />
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}
