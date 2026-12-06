import { sections } from "@/lib/sectionsData";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
export default function ServicesView({
  services,
}: {
  services: typeof sections;
}) {
  return (
    <>
      <div>
        <section className="bg-secondary">
          <div className="mx-auto w-full max-w-[1200px] px-6 py-14 md:py-20">
            <Link href="/" className="text-xs text-gray-600">
              Home / Our services
            </Link>
            <h1 className="mt-3 text-[clamp(28px,3.2vw,42px)] leading-[1.2] font-medium tracking-[-0.045em] text-blue-900 mt-5">
              Care for the whole you.
            </h1>
            <p className="mt-5 max-w-[540px] text-sm leading-7 text-gray-600">
              From everyday checkups to specialist support, explore services
              that help you understand your health and take your next step.
            </p>
          </div>
        </section>
        <section className="mx-auto w-full max-w-[1200px] px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((section) => (
              <article
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-7 transition-shadow hover:shadow-main"
                key={section.title}
              >
                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-blue-400">
                  <FontAwesomeIcon icon={section.icon} className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-medium tracking-tight">
                  {section.title}
                </h2>
                <p className="mb-7 mt-3 flex-1 text-sm leading-7 text-gray-600">
                  {section.brief}
                </p>
                <Link
                  className="flex min-h-11 items-center gap-3 text-sm font-medium text-blue-500"
                  href={`/services/${section.title.replace(/\s+/g, "")}`}
                >
                  Explore service{" "}
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-secondary p-7 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-medium">Not sure where to start?</h2>
              <p className="mt-2 text-sm text-gray-600">
                Find a doctor and discuss the care that is right for you.
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-blue-400 bg-blue-400 px-[22px] py-3 text-[13px] font-medium text-white transition hover:bg-blue-600 hover:shadow-sm"
            >
              Find a doctor
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
