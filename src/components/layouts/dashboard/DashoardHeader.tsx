import Link from "next/link";
export default function DashoardHeader({ name }: { name: string }) {
  return <header className="flex min-h-20 items-center justify-between gap-4 border-b border-gray-200 bg-white px-8 py-[18px] max-lg:pl-16">
    <div><div className="text-xs text-gray-600">Your workspace</div><div className="text-sm font-medium">Welcome, {name || "CarePortal team"}</div></div>
    <div className="flex items-center gap-3"><Link className="hidden text-xs text-gray-600 sm:block" href="/">View website</Link><Link className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#c9d8cf] px-[22px] py-3 text-[13px] font-medium text-blue-900 transition hover:bg-[#e3eee6]" href="/logout">Sign out</Link></div>
  </header>;
}
