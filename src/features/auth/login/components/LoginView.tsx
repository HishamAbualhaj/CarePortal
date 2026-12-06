import AuthLayout from "@/components/layouts/AuthLayout";
import Alert from "@/components/ui/Alert";
import { Field, Input } from "@/components/ui/Input";
import Link from "next/link";

import type useLogin from "@/hooks/useLogin";
export type LoginViewProps = ReturnType<typeof useLogin>;
export default function LoginView({
  values,
  errors,
  changeField,
  validateField,
  feedback,
  resetPending,
  isPending,
  submit,
  reset,
  adminCredentials,
  fillAdminCredentials,
}: LoginViewProps) {
  return (
    <AuthLayout>
      <form
        onSubmit={submit}
        noValidate
        className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-main sm:p-10"
      >
        <h1 className="text-3xl font-medium tracking-tight">Welcome back.</h1>
        <p className="mt-3 text-sm leading-7 text-gray-600">
          Sign in to manage your appointments and stay connected to your care.
        </p>
        <section
          aria-labelledby="admin-credentials-title"
          className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4 sm:p-5"
        >
          <h2 id="admin-credentials-title" className="text-sm font-medium text-blue-900">
            Admin credentials
          </h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
              <dt className="text-gray-600">Email</dt>
              <dd className="break-all font-medium text-blue-900">{adminCredentials.email}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
              <dt className="text-gray-600">Password</dt>
              <dd className="font-medium text-blue-900">{adminCredentials.password}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={fillAdminCredentials}
            disabled={isPending || resetPending}
            className="mt-4 min-h-11 w-full cursor-pointer rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-500 transition hover:border-blue-400 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Use admin credentials
          </button>
        </section>
        <div className="mt-6 space-y-4">
          {feedback && <Alert {...feedback} />}
          {(["email", "password"] as const).map((id) => (
            <Field
              key={id}
              id={id}
              label={id === "email" ? "Email address" : "Password"}
              error={errors[id]}
            >
              <Input
                id={id}
                name={id}
                type={id === "email" ? "email" : "password"}
                autoComplete={id === "email" ? "email" : "current-password"}
                value={values[id]}
                onChange={(event) => changeField(id, event.target.value)}
                onBlur={() => validateField(id)}
                aria-invalid={!!errors[id]}
                aria-describedby={errors[id] ? `${id}-error` : undefined}
              />
            </Field>
          ))}
        </div>
        <button
          type="button"
          disabled={resetPending || isPending}
          onClick={reset}
          className="mt-3 min-h-11 text-sm text-blue-500 hover:underline disabled:opacity-50"
        >
          {resetPending ? "Requesting reset link..." : "Forgot your password?"}
        </button>
        <button
          type="submit"
          disabled={isPending || resetPending}
          className="mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-400 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600 disabled:cursor-wait disabled:opacity-60"
        >
          {isPending ? "Signing in..." : "Sign in"}
        </button>
        <p className="mt-6 flex flex-wrap gap-2 text-sm text-gray-600">
          New to CarePortal?{" "}
          <Link
            className="font-medium text-blue-500 hover:underline"
            href="/register"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
