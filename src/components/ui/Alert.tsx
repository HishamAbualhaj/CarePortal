import { faCircleCheck, faCircleExclamation, faCircleInfo, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function Alert({ message, kind = "error", onDismiss }: { message: string; kind?: "success" | "error" | "info"; onDismiss?: () => void }) {
  const styles = { error: "border-red-200 bg-red-50 text-red-800", success: "border-emerald-200 bg-emerald-50 text-emerald-900", info: "border-sky-200 bg-sky-50 text-sky-900" };
  return <div role={kind === "error" ? "alert" : "status"} className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 text-sm shadow-sm ${styles[kind]}`}>
    <FontAwesomeIcon icon={kind === "error" ? faCircleExclamation : kind === "success" ? faCircleCheck : faCircleInfo} className="mt-0.5 h-4 w-4 shrink-0" />
    <p className="flex-1 leading-6">{message}</p>{onDismiss && <button type="button" aria-label="Dismiss notification" className="-m-2 grid h-10 w-10 place-items-center rounded-md hover:bg-black/5" onClick={onDismiss}><FontAwesomeIcon icon={faXmark} /></button>}
  </div>;
}
