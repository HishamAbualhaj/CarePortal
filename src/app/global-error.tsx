"use client";
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body className="m-0 bg-white font-sans text-slate-900">
        <main className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center gap-5 px-6">
          <h1 className="text-2xl font-semibold">CarePortal could not load.</h1>
          <p>Please try again in a moment.</p>
          <button
            onClick={reset}
            className="rounded-lg bg-teal-700 px-5 py-3 text-white"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
