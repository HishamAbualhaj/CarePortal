import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Input";
import Title from "@/components/ui/Title";
import { contactInfo } from "@/features/contact/config";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import type useContact from "@/hooks/useContact";
export type ContactViewProps = ReturnType<typeof useContact>;
export default function ContactView({
  values,
  errors,
  changeField,
  feedback,
  isPending,
  submit,
}: ContactViewProps) {
  return (
    <>
      <main className="mx-auto w-full max-w-[1200px] px-5 py-12 md:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={submit}
            noValidate
            className="rounded-2xl border border-gray-200 bg-white p-6 md:p-9"
          >
            <Title
              title="Get in touch"
              subtitle="Let's talk about your care."
            />
            <div className="mt-6 space-y-5">
              {feedback && <Alert {...feedback} />}
              {(["name", "email", "subject", "message"] as const).map((id) => {
                const props = {
                  id,
                  name: id,
                  value: values[id],
                  onChange: (
                    event: React.ChangeEvent<
                      HTMLInputElement | HTMLTextAreaElement
                    >,
                  ) => changeField(id, event.target.value),
                  "aria-invalid": !!errors[id],
                  "aria-describedby": errors[id] ? `${id}-error` : undefined,
                };
                return (
                  <Field
                    key={id}
                    id={id}
                    label={
                      {
                        name: "Your name",
                        email: "Email address",
                        subject: "Subject",
                        message: "Message",
                      }[id]
                    }
                    error={errors[id]}
                  >
                    {id === "message" ? (
                      <Textarea {...props} className="min-h-40" />
                    ) : (
                      <Input
                        {...props}
                        type={id === "email" ? "email" : "text"}
                        autoComplete={
                          id === "email"
                            ? "email"
                            : id === "name"
                              ? "name"
                              : undefined
                        }
                      />
                    )}
                  </Field>
                );
              })}
              <Button
                htmlType="submit"
                disabled={isPending}
                text={isPending ? "Sending..." : "Send message"}
              />
            </div>
          </form>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {contactInfo.map((item) => (
              <section
                key={item.title}
                className="flex flex-col justify-center rounded-2xl bg-secondary p-6"
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className="mb-4 size-6 text-blue-400"
                />
                <h2 className="mb-2 text-sm font-semibold">{item.title}</h2>
                {item.lines.map((line, index) => (
                  <p key={index} className="text-sm leading-7 text-gray-600">
                    {line}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
