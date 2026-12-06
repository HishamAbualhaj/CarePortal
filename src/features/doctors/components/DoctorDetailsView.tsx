import ImageFallBack from "@/components/ui/ImageFallBack";
import Image from "next/image";
import Link from "next/link";
export default function DoctorDetailsView({
  doctor,
}: {
  doctor: Record<string, any>;
}) {
  const details = [
    { key: "specialization", label: "Specialization" },
    { key: "country_graduation", label: "Graduation country" },
    { key: "yearsofexperience", label: "Years of experience" },
    { key: "gender", label: "Gender" },
    { key: "city", label: "City" },
    { key: "email", label: "Email" },
  ];
  const photo =
    typeof doctor.image_url === "string"
      ? doctor.image_url
      : doctor.image_url?.image_url;
  return (
    <>
      <div>
        <section className="bg-secondary">
          <div className="mx-auto w-full max-w-[1200px] px-6 py-14">
            <Link href="/doctors" className="text-sm text-blue-500">
              &larr; All doctors
            </Link>
            <h1 className="mt-3 text-[clamp(28px,3.2vw,42px)] leading-[1.2] font-medium tracking-[-0.045em] text-blue-900">
              {doctor.name}
            </h1>
            <p className="mt-3 text-sm text-gray-600">
              {doctor.specialization || "Your care provider"}
            </p>
          </div>
        </section>
        <div className="mx-auto w-full max-w-[1200px] grid gap-8 px-6 py-12 md:grid-cols-[300px_1fr]">
          <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white">
            {photo ? (
              <Image
                src={photo}
                width={500}
                height={500}
                alt={doctor.name}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <ImageFallBack h="300px" />
            )}
            <div className="p-6">
              <h2 className="text-xl font-medium">Plan your next visit.</h2>
              <p className="my-4 text-sm leading-7 text-gray-600">
                View available appointments and choose a time for your care.
              </p>
              <Link
                href="/appointment"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-blue-400 bg-blue-400 px-[22px] py-3 text-[13px] font-medium text-white transition hover:bg-blue-600 hover:shadow-sm w-full"
              >
                Book an appointment
              </Link>
            </div>
          </aside>
          <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-9">
            <h2 className="mb-6 text-2xl font-medium tracking-tight">
              Get to know your doctor
            </h2>
            <dl>
              {details.map(({ key, label }) => (
                <div
                  key={key}
                  className="grid grid-cols-1 gap-1 border-b border-gray-200 py-4 sm:grid-cols-2 sm:gap-4"
                >
                  <dt className="text-sm text-gray-600">{label}</dt>
                  <dd className="break-words text-sm font-medium">
                    {doctor[key] || "Not provided"}
                  </dd>
                </div>
              ))}
            </dl>
            {doctor.decs && (
              <div className="mt-8">
                <h3 className="text-lg font-medium">About</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-8 text-gray-600">
                  {doctor.decs}
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
