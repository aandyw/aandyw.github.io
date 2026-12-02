import BlogPostRow from "@/components/BlogPostRow";
import { getAllPosts, getPostExcerpt } from "@/lib/posts";

const Blog = () => {
  const blogPosts = getAllPosts();

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <header className="mb-8">
        <h1 className="text-[40px] [@media(max-width:640px)]:text-[36px] leading-none font-light mb-4 text-foreground">yapanese</h1>
        <p className="text-base text-muted-foreground font-light max-w-2xl">
          An imperfect blog on topics of interest
        </p>
      </header>

      <div>
        {blogPosts.map((post) => (
          <BlogPostRow
            key={post.slug}
            date={post.date}
            slug={post.slug}
            title={post.title}
            excerpt={getPostExcerpt(post.content)}
          />
        ))}
      </div>

      {blogPosts.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          No posts yet.
        </p>
      )}
    </main>
  );
};

export default Blog;
