import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeKatex from "rehype-katex";
import remarkGemoji from "remark-gemoji";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { mdxComponents } from "@/components/mdx-components";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import { formatReadableDate, renderMarkdownTitle } from "@/lib/utils";
import "./post.css";

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

const PostPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="blog-post max-w-3xl mx-auto px-6 py-6">
      <Link href="/blog" aria-label="Back to blog" className="mb-[18px] flex w-fit items-center gap-1 text-[11px] text-muted-foreground hover:underline focus-visible:underline">
        <span aria-hidden="true">←</span> Back
      </Link>
      <div className="mb-8">
        <h1 className="blog-post-title mb-2">
          {renderMarkdownTitle(post.title)}
        </h1>
        <div className="blog-post-meta flex items-center gap-3 text-muted-foreground">
          <time dateTime={post.date}>{formatReadableDate(post.date)}</time>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="blog-post-meta px-2 py-1 border border-border-color text-muted-foreground hover:border-accent-purple hover:text-accent-purple bg-transparent rounded-md transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="prose dark:prose-invert mx-auto">
        <MDXRemote
          source={post.content}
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
};

export default PostPage;
