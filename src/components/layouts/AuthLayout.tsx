import Link from "next/link";
import type { ReactNode } from "react";
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <main className="flex min-h-dvh">
    <aside className="hidden flex-1 flex-col justify-between bg-[#e9f0e3] p-12 lg:flex [&_h2]:max-w-[500px] [&_h2]:text-[clamp(35px,4vw,56px)] [&_h2]:leading-tight [&_h2]:font-medium [&_h2]:tracking-[-0.05em] [&_p]:mt-5 [&_p]:max-w-[400px] [&_p]:text-sm [&_p]:text-gray-600">
      <Link className="inline-flex items-center gap-2.5 whitespace-nowrap text-[23px] font-semibold tracking-[-1px] max-sm:text-xl" href="/"><span className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-blue-400 text-[22px] text-white" aria-hidden="true">+</span>careportal</Link>
      <div>
        <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-blue-400">Your health, a little simpler</span>
        <h2 className="mt-5">A place to feel<br />looked after.</h2>
        <p>Find your doctor, keep track of appointments, and stay connected to your care. All in one place.</p>
      </div>
      <p>Care that puts people first.</p>
    </aside>
    <div className="flex min-w-0 flex-1 items-center justify-center px-6 py-12 max-sm:px-4 max-sm:py-6"><div className="w-full max-w-[560px]">
      <Link href="/" className="mb-6 inline-block text-sm text-blue-500">&larr; Back to CarePortal</Link>
      {children}
    </div></div>
  </main>;
}
