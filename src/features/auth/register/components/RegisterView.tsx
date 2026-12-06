import AuthLayout from "@/components/layouts/AuthLayout";
import Alert from "@/components/ui/Alert";
import { Field, Input, Select } from "@/components/ui/Input";
import Link from "next/link";

import { fields } from "@/features/auth/register/config";
import type useRegister from "@/hooks/useRegister";
export type RegisterViewProps = ReturnType<typeof useRegister>;
export default function RegisterView({
  values,
  errors,
  changeField,
  validateField,
  message,
  isPending,
  submit,
}: RegisterViewProps) {
  return (
    <AuthLayout>
      <form
        onSubmit={submit}
        noValidate
        className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-main sm:p-10"
      >
        <h1 className="text-3xl font-medium tracking-tight">
          Your care starts here.
        </h1>
        <p className="mt-3 text-sm leading-7 text-gray-600">
          Create your account to find a doctor and book your first visit.
        </p>
        {message && (
          <div className="mt-5">
            <Alert message={message} />
          </div>
        )}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {fields.map((field) => {
            const props = {
              id: field.id,
              name: field.id,
              value: values[field.id],
              autoComplete: field.autoComplete,
              onChange: (
                event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
              ) => changeField(field.id, event.target.value),
              onBlur: () => validateField(field.id),
              "aria-invalid": !!errors[field.id],
              "aria-describedby": errors[field.id]
                ? `${field.id}-error`
                : undefined,
            };
            return (
              <Field
                key={field.id}
                id={field.id}
                label={field.label}
                error={errors[field.id]}
              >
                {field.type === "select" ? (
                  <Select {...props}>
                    <option value="">Choose gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </Select>
                ) : (
                  <Input
                    {...props}
                    type={field.type}
                    {...(field.id === "date"
                      ? { max: new Date().toISOString().slice(0, 10) }
                      : {})}
                  />
                )}
              </Field>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-gray-600">
          Use at least 6 characters for your password.
        </p>
        <button
          type="submit"
          disabled={isPending}
          className="mt-6 flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-400 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-600 disabled:cursor-wait disabled:opacity-60"
        >
          {isPending ? "Creating account..." : "Create account"}
        </button>
        <p className="mt-6 flex flex-wrap gap-2 text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-blue-500 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
