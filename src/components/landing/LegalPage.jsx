import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function LegalPage({
  eyebrow,
  title,
  intro,
  lastUpdated,
  sections,
}) {
  return (
    <div className="bg-[#efecea]">
      <section className="px-4 pt-12 pb-10 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl bg-white px-6 py-10 md:px-10 md:py-14">
            <Badge
              variant="outline"
              className="h-7 w-fit border-0 bg-neutral-100 px-3 py-2 text-sm font-normal leading-5"
            >
              {eyebrow}
            </Badge>
            <div className="mt-5 max-w-3xl">
              <h1 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-5xl">
                {title}
              </h1>
              <p className="mt-4 text-base leading-7 text-neutral-600 sm:text-lg">
                {intro}
              </p>
            </div>
            <div className="mt-6 text-sm text-neutral-500">
              Last updated: {lastUpdated}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
            <aside className="rounded-2xl bg-white p-6 lg:sticky lg:top-28 lg:h-fit">
              <p className="text-sm font-medium uppercase tracking-[0.16em] text-neutral-500">
                On this page
              </p>
              <div className="mt-4 flex flex-col gap-3">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-sm text-neutral-700 underline-offset-4 hover:underline"
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </aside>

            <div className="rounded-2xl bg-white p-6 md:p-8">
              <div className="space-y-10">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 border-b border-neutral-200 pb-10 last:border-b-0 last:pb-0"
                  >
                    <h2 className="text-2xl font-medium text-neutral-900">
                      {section.title}
                    </h2>
                    <div className="mt-4 space-y-4 text-[15px] leading-7 text-neutral-700">
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {section.items?.length ? (
                        <ul className="space-y-3 pl-5 list-disc marker:text-neutral-500">
                          {section.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-10 rounded-2xl bg-neutral-100 p-5">
                <h3 className="text-lg font-medium text-neutral-900">
                  Questions?
                </h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  If you have questions about these policies, contact us and we
                  will point you to the right team.
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex text-sm font-medium text-neutral-900 underline underline-offset-4"
                >
                  Contact Zobliss
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
