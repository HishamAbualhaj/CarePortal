"use client";
import type { PopupProps } from "@/types/AdminPanelProps";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import Button from "./Button";
import { ValidationContext } from "./Input";
interface ComponentProps extends PopupProps { setPopup: Dispatch<SetStateAction<PopupProps | null>>; }
export default function Popup({ popupTitle, PopupContent, popupAction, popupActionText, setPopup, isPending }: ComponentProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [errors, setErrors] = useState<Record<string,string>>({});
  useEffect(() => {
    const element = dialog.current;
    const showErrors = (event: Event) => { const errors = (event as CustomEvent<Record<string,string>>).detail; setErrors(errors); element?.querySelector<HTMLElement>(`[id="${Object.keys(errors)[0]}"]`)?.focus(); };
    element?.addEventListener("validation-errors", showErrors); element?.showModal();
    const previous = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { element?.removeEventListener("validation-errors", showErrors); element?.close(); document.body.style.overflow = previous; };
  }, []);
  return <dialog ref={dialog} aria-labelledby="popup-title" aria-busy={isPending} onCancel={() => setPopup(null)} onClick={event => { if (event.target === event.currentTarget) setPopup(null); }} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-32px)] max-w-[700px] overflow-auto rounded-2xl border border-gray-200 bg-white p-0 text-blue-900 shadow-main backdrop:bg-black/35 backdrop:backdrop-blur-sm">
    <div className="border-b border-gray-200 p-6"><h2 id="popup-title" className="text-xl font-medium">{popupTitle}</h2></div>
    <ValidationContext.Provider value={{ errors, clear: id => setErrors(previous => ({ ...previous, [id]: "" })) }}><div className="px-6 py-3">{typeof PopupContent === "function" ? <PopupContent /> : PopupContent}</div></ValidationContext.Provider>
    <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 p-6"><Button onClick={() => setPopup(null)} text="Cancel" type="close" /><Button onClick={() => { setErrors({}); void Promise.resolve().then(() => popupAction?.()).catch(() => { /* The global mutation handler displays the error. */ }); }} disabled={isPending} text={isPending ? "Please wait..." : popupActionText} /></div>
  </dialog>;
}
