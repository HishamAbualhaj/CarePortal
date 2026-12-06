import Image from "next/image";
import Link from "next/link";
export default function ArticleView({
  article,
}: {
  article: Record<string, any>;
}) {
  return (
    <>
      <div className="mx-auto max-w-[860px] px-6 py-12 md:py-20">
        <Link href="/news" className="text-sm text-blue-500">
          &larr; News & insights
        </Link>
        <article>
          <h1 className="mt-8 text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            {article.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            {article.subtitle}
          </p>
          <div className="my-7 flex flex-wrap gap-4 border-y border-gray-200 py-4 text-xs text-gray-600">
            {article.doctor && <span>By {article.doctor}</span>}
            {article.created_at && <span>{String(article.created_at)}</span>}
          </div>
          {article.image_url && (
            <Image
              alt={article.title}
              width={1000}
              height={600}
              src={article.image_url}
              className="my-8 max-h-[480px] w-full rounded-2xl object-cover"
            />
          )}
          <div className="whitespace-pre-line text-base leading-8 text-gray-600">
            {article.description}
          </div>
        </article>
        <div className="mt-12 border-t border-gray-200 pt-6">
          <Link
            href="/news"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#c9d8cf] px-[22px] py-3 text-[13px] font-medium text-blue-900 transition hover:bg-[#e3eee6]"
          >
            Explore more articles
          </Link>
        </div>
      </div>
    </>
  );
}
