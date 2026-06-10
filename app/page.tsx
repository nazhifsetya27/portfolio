import { site, caseStudies, approach } from "@/content/data"
import { diagramBySlug } from "@/components/diagrams"
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons"

function Rule() {
  return <hr className="my-14 border-0 border-t border-[var(--color-rule)]" />
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-2xl text-[var(--color-ink)] mb-8">
      {children}
    </h2>
  )
}

function TextLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      className="text-[var(--color-link)] underline decoration-[1px] hover:decoration-2"
    >
      {children}
    </a>
  )
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 font-sans text-[17px] leading-relaxed">
      {/* Header */}
      <header>
        <h1 className="font-serif text-4xl sm:text-[2.75rem] leading-tight">
          {site.name}
        </h1>
        <p className="mt-2 text-[var(--color-muted)]">{site.role}</p>

        <p className="mt-8">{site.tagline}</p>

        <p className="mt-6 text-sm text-[var(--color-muted)]">
          {site.location} · {site.availability}
        </p>
        <p className="mt-3 text-sm flex flex-wrap gap-x-5 gap-y-1">
          <TextLink href={site.github}>
            <GitHubIcon />
            GitHub
          </TextLink>
          <TextLink href={site.linkedin}>
            <LinkedInIcon />
            LinkedIn
          </TextLink>
          <TextLink href={`mailto:${site.email}`}>
            <MailIcon />
            {site.email}
          </TextLink>
        </p>
      </header>

      <Rule />

      {/* Case studies */}
      <section>
        <Heading>Selected work</Heading>

        {caseStudies.map((cs, idx) => (
          <article key={cs.slug} id={cs.slug}>
            {idx > 0 && (
              <hr className="my-12 border-0 border-t border-[var(--color-rule)] w-16" />
            )}

            <h3 className="font-serif text-xl leading-snug">
              {cs.title}
              {cs.public && cs.link && (
                <>
                  {"  "}
                  <span className="text-base font-sans">
                    <TextLink href={cs.link}>
                      {cs.link.replace("https://", "")}
                    </TextLink>
                  </span>
                </>
              )}
            </h3>
            <p className="mt-2 text-[15px] text-[var(--color-muted)]">
              {cs.subtitle}
            </p>

            <p className="mt-4 text-[15px]">
              <span className="text-[var(--color-faint)]">Role.</span>{" "}
              {cs.role}
            </p>
            <p className="mt-1 text-[15px]">
              <span className="text-[var(--color-faint)]">Stack.</span>{" "}
              {cs.stack.join(" · ")}
            </p>

            {diagramBySlug[cs.slug]?.()}

            <p className="mt-2">{cs.problem}</p>

            <ul className="mt-4 flex flex-col gap-2.5 list-disc pl-5 marker:text-[var(--color-faint)]">
              {cs.built.map((b, i) => (
                <li key={i} className="text-[16px]">
                  {b}
                </li>
              ))}
            </ul>

            <p className="mt-5 border-l-2 border-[var(--color-rule)] pl-4 italic text-[var(--color-muted)]">
              {cs.outcome}
            </p>
          </article>
        ))}
      </section>

      <Rule />

      {/* Approach */}
      <section>
        <Heading>{approach.title}</Heading>
        <div className="flex flex-col gap-4">
          {approach.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <Rule />

      {/* Contact */}
      <section>
        <Heading>Contact</Heading>
        <p>
          Email: <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
        </p>
      </section>

      <footer className="mt-20 text-[13px] text-[var(--color-faint)]">
        © {new Date().getFullYear()} {site.name}. Client work shown is
        anonymized and described at architecture level only.
      </footer>
    </main>
  )
}
