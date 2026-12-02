import Link from "next/link";
import { formatReadableDate, renderMarkdownTitle } from "@/lib/utils";

interface BlogPostRowProps {
  date: string;
  slug: string;
  title: string;
  excerpt: string;
}

const BlogPostRow = ({ date, slug, title, excerpt }: BlogPostRowProps) => {
  return (
    <article>
      <Link
        href={`/blog/${slug}`}
        className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-2 sm:gap-x-5 gap-y-1 py-3.5 text-foreground"
      >
        <h2 className="text-lg font-normal leading-[1.35] group-hover:underline group-focus-visible:underline">
          {renderMarkdownTitle(title)}
        </h2>
        <time dateTime={date} className="whitespace-nowrap text-xs text-muted-foreground">
          {formatReadableDate(date)}
        </time>
        {excerpt && <p className="col-span-2 line-clamp-2 text-[15px] leading-normal text-muted-foreground">{excerpt}</p>}
      </Link>
    </article>
  );
};

export default BlogPostRow;
