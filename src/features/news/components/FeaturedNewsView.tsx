import ImageFallBack from "@/components/ui/ImageFallBack";
import Title from "@/components/ui/Title";
import Image from "next/image";
import Link from "next/link";
export default function FeaturedNewsView({
  news,
  status,
}: {
  news: Record<string, any>[];
  status: boolean;
}) {
  return (
    <div className="mx-auto w-full max-w-[1200px]">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <Title
            title="From our care team"
            subtitle="A healthier perspective."
          />
        </div>
        <Link
          href="/news"
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#c9d8cf] px-[22px] py-3 text-[13px] font-medium text-blue-900 transition hover:bg-[#e3eee6]"
        >
          All news & insights
        </Link>
      </div>
      {news.length ? (
        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {news.map((item: Record<string, any>) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              {item.image_url ? (
                <Image
                  alt={item.title}
                  width={600}
                  height={300}
                  className="h-52 w-full object-cover"
                  src={item.image_url}
                />
              ) : (
                <ImageFallBack h="208px" />
              )}
              <div className="p-6">
                <h3 className="text-xl font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.subtitle}
                </p>
                <Link
                  className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-blue-500"
                  href={`/news/${item.id}`}
                >
                  Read article &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-200 bg-white px-6 py-[50px] text-center text-sm text-gray-600 mt-9">
          <p>
            {status
              ? "New stories from our care team will appear here."
              : "News is temporarily unavailable. Please check back soon."}
          </p>
          <Link href="/news" className="mt-3 inline-block text-blue-500">
            Browse news & insights
          </Link>
        </div>
      )}
    </div>
  );
}
