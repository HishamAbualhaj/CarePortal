import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import { Field, Select, Textarea } from "@/components/ui/Input";
import Title from "@/components/ui/Title";
import Link from "next/link";

import type useConsultation from "@/hooks/useConsultation";
export type ConsultationViewProps = ReturnType<typeof useConsultation>;
export default function ConsultationView({
  user,
  values,
  errors,
  changeField,
  feedback,
  isPending,
  submit,
  doctors,
}: ConsultationViewProps) {
  return (
    <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 lg:grid-cols-2">
      <div>
        <Title
          title="Telemedicine consultation"
          subtitle="A conversation can help."
        />
        <p className="mt-5 max-w-[480px] text-sm leading-8 text-gray-600">
          Have a question about your health? Send a message to your doctor and
          share what is on your mind. Sign in to choose a doctor and start the
          conversation.
        </p>
      </div>
      <form
        onSubmit={submit}
        noValidate
        className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6"
      >
        {!user && (
          <p className="text-sm text-gray-600">
            <Link
              href="/login?next=/"
              className="font-medium text-blue-500 underline"
            >
              Sign in
            </Link>{" "}
            to message your doctor.
          </p>
        )}
        {feedback && <Alert {...feedback} />}
        <Field
          id="consultation-doctor"
          label="Choose your doctor"
          error={errors.doctor_id}
        >
          <Select
            id="consultation-doctor"
            disabled={!user || isPending}
            value={values.doctor_id}
            onChange={(event) => changeField("doctor_id", event.target.value)}
            aria-invalid={!!errors.doctor_id}
            aria-describedby={
              errors.doctor_id ? "consultation-doctor-error" : undefined
            }
          >
            <option value="">Select a doctor</option>
            {doctors.map((doctor: Record<string, any>) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field
          id="consultation-message"
          label="Your message"
          error={errors.message}
        >
          <Textarea
            id="consultation-message"
            className="min-h-40"
            disabled={!user || isPending}
            value={values.message}
            onChange={(event) => changeField("message", event.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message ? "consultation-message-error" : undefined
            }
          />
        </Field>
        <Button
          htmlType="submit"
          disabled={!user || isPending}
          text={isPending ? "Sending..." : "Send message"}
          className="w-full"
        />
      </form>
    </div>
  );
}
