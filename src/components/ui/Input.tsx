"use client";
import { createContext, useContext, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
export const ValidationContext = createContext<{ errors: Record<string,string>; clear: (id: string) => void } | null>(null);
const base = "w-full min-w-0 min-h-12 rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-blue-900 transition-colors placeholder:text-gray-500 focus:border-blue-400 focus:outline-none focus:ring-3 focus:ring-blue-400/15 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 aria-invalid:border aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500/15";
function useFieldError(id?: string) { const context = useContext(ValidationContext); return { error: id ? context?.errors[id] : undefined, clear: () => { if (id) context?.clear(id); } }; }
function ErrorLabel({ id, error }: {id?: string; error?: string}) { return error ? <p id={`${id}-error`} role="alert" className="mt-1 text-xs leading-5 text-red-600">{error}</p> : null; }
export function Input({ className = "", onChange, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  const field = useFieldError(props.id);
  return <><input {...props} aria-invalid={field.error ? true : props["aria-invalid"]} aria-describedby={field.error ? `${props.id}-error` : props["aria-describedby"]} onChange={event => { field.clear(); onChange?.(event); }} className={`${base} ${className}`} /><ErrorLabel id={props.id} error={field.error} /></>;
}
export function Select({ className = "", onChange, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  const field = useFieldError(props.id);
  return <><select {...props} aria-invalid={field.error ? true : props["aria-invalid"]} aria-describedby={field.error ? `${props.id}-error` : props["aria-describedby"]} onChange={event => { field.clear(); onChange?.(event); }} className={`${base} cursor-pointer ${className}`} /><ErrorLabel id={props.id} error={field.error} /></>;
}
export function Textarea({ className = "", onChange, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const field = useFieldError(props.id);
  return <><textarea {...props} aria-invalid={field.error ? true : props["aria-invalid"]} aria-describedby={field.error ? `${props.id}-error` : props["aria-describedby"]} onChange={event => { field.clear(); onChange?.(event); }} className={`${base} resize-y ${className}`} /><ErrorLabel id={props.id} error={field.error} /></>;
}
export function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return <div className="flex min-w-0 flex-col gap-1.5"><label htmlFor={id} className="text-sm font-medium text-blue-900">{label}</label>{children}<ErrorLabel id={id} error={error} /></div>;
}
