"use client";
import Alert from "@/components/ui/Alert";
import { useEffect } from "react";
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page rendering failed", { digest: error.digest });
  }, [error]);
  return (
    <main className="mx-auto flex min-h-[70dvh] max-w-lg flex-col justify-center gap-6 px-6">
      <h1 className="text-3xl font-medium">We could not load this page.</h1>
      <Alert message="Please try again. If the problem continues, come back shortly." />
      <button
        onClick={reset}
        className="min-h-12 rounded-xl bg-blue-400 px-6 py-3 text-sm font-medium text-white hover:bg-blue-600"
      >
        Try again
      </button>
    </main>
  );
}
