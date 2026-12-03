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
      <Link href="/projects" aria-label="Back to projects" className="mb-[18px] flex w-fit items-center gap-1 text-[11px] text-muted-foreground hover:underline focus-visible:underline">
        <span aria-hidden="true">←</span> Back
      </Link>
      <header className="mb-7">
        <h1 className="text-4xl sm:text-[40px] leading-[1.15] font-normal tracking-[-1px]">
          {project.title}
        </h1>

        <p className="mt-[11px] text-[15px] leading-normal text-muted-foreground">
          {project.description}
        </p>
      </header>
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
