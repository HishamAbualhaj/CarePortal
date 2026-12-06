import AuthLayout from "@/components/layouts/AuthLayout";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Link from "next/link";

import type useVerification from "@/hooks/useVerification";
export type VerificationViewProps = ReturnType<typeof useVerification>;
export default function VerificationView({
  pending,
  message,
  kind,
  resend,
}: VerificationViewProps) {
  return (
    <AuthLayout>
      <div className="w-full max-w-[560px] rounded-[20px] border border-gray-200 bg-white p-[clamp(24px,4vw,48px)] shadow-main [&_label]:text-[13px] [&_label]:font-medium [&_button]:mt-3 [&_button]:w-full">
        <div
          className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-blue-400 text-[22px] text-white mb-6"
          aria-hidden="true"
        >
          @
        </div>
        <h1 className="text-3xl font-medium tracking-tight">
          Check your inbox.
        </h1>
        <p className="mt-4 text-sm leading-7 text-gray-600">
          We sent you a verification link. Open the email and follow the link to
          verify your address before continuing with your care.
        </p>
        <Button
          text={pending ? "Sending..." : "Resend verification email"}
          onClick={resend}
          disabled={pending}
        />
        {message && (
          <div className="mt-4">
            <Alert message={message} kind={kind} />
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-between gap-4 text-sm">
          <Link href="/login" className="text-blue-500">
            Continue to sign in
          </Link>
          <Link href="/logout" className="text-gray-600">
            Sign out
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
