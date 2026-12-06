import { faArrowUpFromBracket, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import type { ChangeEventHandler } from "react";

interface ImageUploadProps {
  id: string;
  src?: string | null;
  fileName?: string | null;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export default function ImageUpload({ id, src, fileName, onChange }: ImageUploadProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-dashed border-blue-200 bg-blue-50/60 p-4 sm:flex-row sm:items-center">
      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white text-blue-400">
        {src ? (
          <Image
            src={src}
            alt="Profile photo preview"
            width={80}
            height={80}
            unoptimized={src.startsWith("blob:")}
            className="h-full w-full object-cover"
          />
        ) : (
          <FontAwesomeIcon icon={faUser} className="h-8 w-8" aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-blue-900">Profile photo</p>
        <p id={`${id}-hint`} className="mt-1 text-xs leading-5 text-gray-600">
          Choose an image from your device.
        </p>
        <input
          id={id}
          name={id}
          type="file"
          accept="image/*"
          onChange={onChange}
          aria-describedby={`${id}-hint ${id}-filename`}
          className="peer sr-only"
        />
        <label
          htmlFor={id}
          className="mt-3 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-500 transition hover:border-blue-400 hover:bg-blue-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-blue-400"
        >
          <FontAwesomeIcon icon={faArrowUpFromBracket} className="h-3.5 w-3.5" aria-hidden="true" />
          {src ? "Replace photo" : "Choose photo"}
        </label>
        <p id={`${id}-filename`} aria-live="polite" className="mt-2 break-all text-xs leading-5 text-gray-600">
          {fileName || (src ? "Current profile photo" : "No photo selected")}
        </p>
      </div>
    </div>
  );
}
