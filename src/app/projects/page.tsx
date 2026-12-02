import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAllProjects } from "@/lib/projects";
import { getAllPublications } from "@/lib/publications";

export default function ProjectsPage() {
  const projects = getAllProjects();
  const publications = getAllPublications();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <header className="mb-6">
        <h1 className="text-[40px] [@media(max-width:640px)]:text-[36px] leading-none font-light mb-4 text-foreground">projects</h1>
        <p className="text-base text-muted-foreground font-light max-w-2xl">
          A growing collection of projects.
        </p>
      </header>

      <div className="grid gap-9">
        {projects.map((project) => (
          <article key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="group grid grid-cols-[80px_minmax(0,1fr)] items-start gap-5 sm:grid-cols-[115px_minmax(0,1fr)]">
              <Image
                src={project.image}
                alt=""
                width={115}
                height={85}
                className="h-[65px] w-20 shrink-0 rounded-[2px] object-cover sm:h-[85px] sm:w-[115px]"
              />
              <div className="min-w-0 break-words">
                <h2 className="mb-[7px] text-xl leading-[1.3] font-normal group-hover:underline group-focus-visible:underline">
                  {project.title}
                </h2>
                <p className="md:max-w-11/12 text-sm leading-normal text-muted-foreground">{project.description}</p>
                {project.tags?.length > 0 && (
                  <p className="mt-1.5 text-[11px] text-muted-foreground">{project.tags.join(" · ")}</p>
                )}
              </div>
            </Link>
          </article>
        ))}
      </div>

      <section className="mt-20">
        <header className="mb-6">
          <h2 className="text-4xl font-light mb-4 text-foreground">
            publications
          </h2>
          <p className="text-base text-muted-foreground font-light max-w-2xl">
            A collection of publications.
          </p>
        </header>

        <div className="space-y-12">
          {publications.map((pub) => (
            <article key={pub.slug} className="group relative">
              <div className="min-w-0 space-y-3 break-words">
                <h3 className="md:max-w-11/12 text-lg font-light text-foreground leading-relaxed">
                  {pub.title}
                </h3>

                <p className="text-muted-foreground text-sm">
                  {pub.authors.map((author, authorIndex) => (
                    <span key={author}>
                      {author === "Andy Wu" ? (
                        <span className="underline decoration-accent-purple">
                          {author}
                        </span>
                      ) : (
                        author
                      )}
                      {authorIndex < pub.authors.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>

                <p className="text-muted-foreground italic text-sm">
                  {pub.journal},{" "}
                  {new Date(pub.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    timeZone: "UTC",
                  })}
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="text-xs px-3 py-1 h-auto border-border-color text-muted-foreground hover:border-accent-purple hover:text-accent-purple transition-all duration-200 rounded-[2px]"
                >
                  <a href={pub.url} target="_blank" rel="noopener noreferrer">
                    {pub.type}
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>

        {publications.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No publications.</p>
          </div>
        )}
      </section>
    </div>
  );
}
