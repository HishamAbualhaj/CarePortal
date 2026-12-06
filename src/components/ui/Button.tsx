import type { ButtonHTMLAttributes, ReactNode } from "react";
interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick"> {
  onClick?: () => void; text?: string; type?: "default" | "close"; htmlType?: "button" | "submit" | "reset"; size?: "normal" | "large"; icon?: ReactNode;
}
export default function Button({ text = "Submit", type = "default", htmlType = "button", size = "normal", icon, className = "", children, ...props }: ButtonProps) {
  return <button {...props} type={htmlType} className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-sm font-medium transition active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 ${type === "close" ? "bg-gray-100 text-gray-700 hover:bg-gray-200" : "bg-blue-400 text-white hover:bg-blue-600"} ${size === "large" ? "px-6 py-4 text-base" : ""} ${className}`}>{icon}{children || text}</button>;
}
