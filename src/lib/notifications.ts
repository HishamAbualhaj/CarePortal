import { errorMessage } from "./api-error";
export type Message = {
  id: number;
  kind: "success" | "error" | "info";
  message: string;
};
const listeners = new Set<(message: Message) => void>();
let last = { message: "", time: 0 };
let sequence = 0;
function send(kind: Message["kind"], value: unknown) {
  if (value === undefined || value === null || value === "") return;
  const message = value instanceof Error ? errorMessage(value) : String(value);
  if (last.message === message && Date.now() - last.time < 1500) return;
  last = { message, time: Date.now() };
  const item = { id: ++sequence, kind, message };
  listeners.forEach((listener) => listener(item));
}
export const notify = {
  success: (message: unknown) => send("success", message),
  error: (message: unknown) => send("error", message),
  info: (message: unknown) => send("info", message),
};

export function subscribeNotifications(listener: (message: Message) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
