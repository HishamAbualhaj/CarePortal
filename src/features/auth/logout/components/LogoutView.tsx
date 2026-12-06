import Alert from "@/components/ui/Alert";

import type useLogout from "@/hooks/useLogout";
export type LogoutViewProps = ReturnType<typeof useLogout>;
export default function LogoutView({ error, logout }: LogoutViewProps) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-5 px-6">
      {error ? (
        <>
          <Alert message={error} />
          <button
            onClick={logout}
            className="min-h-12 rounded-xl bg-blue-400 px-5 py-3 text-white"
          >
            Try signing out again
          </button>
        </>
      ) : (
        <p role="status" className="text-center text-sm text-gray-600">
          Signing out...
        </p>
      )}
    </main>
  );
}
