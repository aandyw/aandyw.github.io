import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faXTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

const HeroSection = () => {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-12 pb-6">
      <header className="mb-7">
        <h1 className="text-4xl sm:text-[40px] leading-[1.15] tracking-[-1px] font-normal text-foreground">
          Andy Wu
        </h1>
        <p className="mt-[11px] text-[15px] leading-normal text-muted-foreground">
          Trying to build new things ツ
        </p>
      </header>

      <div className="flow-root">
        <div className="mx-auto mb-4 w-36 min-[480px]:float-right min-[480px]:ml-6 min-[480px]:mr-0">
          <figure>
            <Image
              src="/assets/img/profile-image.jpg"
              alt="A cat looking at the camera"
              className="h-auto w-full rounded-sm"
              width={144}
              height={154}
            />
          </figure>

          <div className="mt-2 flex items-center justify-between [&_a]:inline-flex [&_a]:size-6 [&_a]:items-center [&_a]:justify-center">
            <a
              href="mailto:dev.aandyw@gmail.com"
              className="text-foreground hover:text-accent-purple transition-colors"
              title="email"
            >
              <FontAwesomeIcon icon={faEnvelope} className="size-4" />
            </a>

            <a
              href="https://scholar.google.ca/citations?user=BuyZ4TkAAAAJ"
              className="text-foreground hover:text-accent-purple transition-colors"
              title="Google Scholar"
              rel="external nofollow noopener"
              target="_blank"
            >
              <FontAwesomeIcon icon={faGraduationCap} className="size-4" />
            </a>

            <a
              href="https://github.com/aandyw"
              className="text-foreground hover:text-accent-purple transition-colors"
              title="GitHub"
              rel="external nofollow noopener"
              target="_blank"
            >
              <FontAwesomeIcon icon={faGithub} className="size-4" />
            </a>

            <a
              href="https://twitter.com/_aandyw"
              className="text-foreground hover:text-accent-purple transition-colors"
              title="Twitter"
              rel="external nofollow noopener"
              target="_blank"
            >
              <FontAwesomeIcon icon={faXTwitter} className="size-4" />
            </a>

            <a
              href="https://linkedin.com/in/aandyw"
              className="text-foreground hover:text-accent-purple transition-colors"
              title="LinkedIn"
              rel="external nofollow noopener"
              target="_blank"
            >
              <FontAwesomeIcon icon={faLinkedin} className="size-4" />
            </a>
          </div>
        </div>

        <article className="space-y-[17px] text-foreground leading-[1.65] text-base [&_a]:underline [&_a]:underline-offset-2">
          <p>
            Hi there! I'm a final year student studying Mathematics and Computer
            Science at the{" "}
            <a
              href="https://uwaterloo.ca"
              className="text-accent-purple hover:text-accent-purple-hover hover:underline transition-colors"
            >
              University of Waterloo
            </a>
            .
          </p>

          <p>
            This portfolio was created to both showcase my ongoing{" "}
            <Link
              href="/projects"
              className="text-accent-purple hover:text-accent-purple-hover hover:underline transition-colors"
            >
              projects
            </Link>{" "}
            and{" "}
            <Link
              href="/cv"
              className="text-accent-purple hover:text-accent-purple-hover hover:underline transition-colors"
            >
              experiences
            </Link>{" "}
            while also giving me a space to track the things I've learned. This
            could be through blog posts, project showcases, or something else.
          </p>

          <p>
            My goal is to "try" (heavy emphasis on try) to be consistent with
            publishing something without needing something to be perfect.
          </p>

          <p>
            Hopefully you didn't spend too long reading this...but if you're
            already here you might as well look around ツ
          </p>
        </article>
      </div>
    </section>
  );
};

export default HeroSection;
