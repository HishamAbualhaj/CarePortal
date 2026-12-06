import ImageFallBack from "@/components/ui/ImageFallBack";
import Title from "@/components/ui/Title";
import Image from "next/image";
import Link from "next/link";

import type useFeaturedDoctors from "@/hooks/useFeaturedDoctors";
export type FeaturedDoctorsViewProps = ReturnType<typeof useFeaturedDoctors>;
export default function FeaturedDoctorsView({
  isLoading,
  isError,
  doctors,
}: FeaturedDoctorsViewProps) {
  return (
    <div className="mx-auto w-full max-w-[1200px]">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <Title
            title="Meet your care team"
            subtitle="People who put you first."
          />
        </div>
        <Link
          href="/doctors"
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#c9d8cf] px-[22px] py-3 text-[13px] font-medium text-blue-900 transition hover:bg-[#e3eee6]"
        >
          Explore all doctors
        </Link>
      </div>
      {isLoading ? (
        <div
          className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          role="status"
          aria-label="Loading doctors"
        >
          {[1, 2, 3].map((key) => (
            <div
              key={key}
              className="h-80 animate-pulse rounded-2xl bg-secondary"
            />
          ))}
        </div>
      ) : doctors.length ? (
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.slice(0, 3).map((doctor: Record<string, any>) => (
            <article
              key={doctor.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              {doctor.image_url ? (
                <Image
                  src={doctor.image_url}
                  alt={doctor.name}
                  width={500}
                  height={400}
                  className="h-64 w-full object-cover"
                />
              ) : (
                <ImageFallBack h="256px" />
              )}
              <div className="p-6">
                <h3 className="text-lg font-medium">{doctor.name}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {doctor.specialization ||
                    doctor.speciality ||
                    "Medical specialist"}
                </p>
                <Link
                  className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-blue-500"
                  href={`/doctors/${doctor.id}`}
                >
                  View profile &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-200 bg-white px-6 py-[50px] text-center text-sm text-gray-600 mt-9">
          <p>
            {isError
              ? "We could not load the care team right now."
              : "Explore our directory to find your next care provider."}
          </p>
          <Link href="/doctors" className="mt-3 inline-block text-blue-500">
            Open doctor directory
          </Link>
        </div>
      )}
    </div>
  );
}
