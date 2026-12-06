import Button from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { doctorFilters as selectButton } from "@/features/doctors/config";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";

import type useDoctors from "@/hooks/useDoctors";
export type DoctorsViewProps = ReturnType<typeof useDoctors>;
export default function DoctorsView({
  searchData,
  doctors,
  isLoading,
  isError,
  handleChange,
  clearFilters,
}: DoctorsViewProps) {
  return (
    <>
      <div className="mx-auto w-full max-w-[1200px] py-12 flex justify-center text-center flex-col gap-8 px-5">
        <div className="flex flex-col gap-3 border-b border-gray-300 pb-10 flex-1">
          <div className="mt-3 text-[clamp(28px,3.2vw,42px)] leading-[1.2] font-medium tracking-[-0.045em] text-blue-900">
            Find someone who understands.
          </div>
          <div className="text-gray-600">
            Explore our doctors and find care that fits your needs.
          </div>
        </div>

        <div className="flex xl:flex-row flex-col gap-5">
          <div className="flex flex-col gap-5 text-start rounded-2xl border border-gray-200 bg-white p-6 xl:w-[260px] xl:shrink-0">
            <div className="flex flex-col gap-3">
              <label htmlFor="search" className="text-sm font-medium">
                Search by name
              </label>
              <Input
                id="search"
                value={searchData["search"]}
                onChange={handleChange}
                type="text"
                placeholder="Search doctor"
              />
            </div>

            {selectButton.map((btn, i) => (
              <div key={i} className="flex flex-col gap-3">
                <label htmlFor={btn.id} className="text-sm font-medium">
                  {btn.text}
                </label>
                <Select
                  onChange={handleChange}
                  value={searchData[btn.id]}
                  id={btn.id}
                >
                  <option value="">Any option</option>
                  {btn.options.map((option, i) => (
                    <option key={i} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              </div>
            ))}

            <Button text="Clear filters" onClick={clearFilters} />
          </div>
          <div className="xl:flex-1 min-w-0 relative">
            <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
              {isLoading && (
                <div
                  role="status"
                  className="rounded-xl border border-dashed border-gray-200 bg-white px-6 py-[50px] text-center text-sm text-gray-600 lg:col-span-2"
                >
                  Loading doctors...
                </div>
              )}
              {!isLoading && doctors.length === 0 && (
                <div className="rounded-xl border border-dashed border-gray-200 bg-white px-6 py-[50px] text-center text-sm text-gray-600 lg:col-span-2">
                  {isError
                    ? "We could not load doctors. Please try again shortly."
                    : "No doctors match your search. Try clearing the filters."}
                </div>
              )}
              {doctors.map((doc: Record<string, any>, i: number) => (
                <div
                  key={i}
                  className="flex justify-between flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 h-fit"
                >
                  <div className="">
                    {doc?.image_url ? (
                      <Image
                        alt="user profile"
                        src={doc.image_url}
                        width={500}
                        height={500}
                        className="w-full h-56 rounded-xl object-cover"
                      />
                    ) : (
                      <FontAwesomeIcon
                        className="lg:text-8xl text-4xl text-gray-300 lg:p-10 p-5"
                        icon={faUser}
                      />
                    )}
                    <div className="font-bold text-xl">{doc.name}</div>
                    <div className="text-gray-500">{doc.specialization}</div>
                  </div>
                  <Link
                    href={`/doctors/${doc.id}`}
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-blue-400 bg-blue-400 px-[22px] py-3 text-[13px] font-medium text-white transition hover:bg-blue-600 hover:shadow-sm"
                  >
                    View profile
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
