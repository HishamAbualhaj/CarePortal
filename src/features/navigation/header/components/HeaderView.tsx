import {
  faArrowRight,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

import { links } from "@/features/navigation/header/config";
import type useHeader from "@/hooks/useHeader";
export type HeaderViewProps = ReturnType<typeof useHeader>;
export default function HeaderView({
  pathname,
  auth,
  isOpen,
  closeMenu,
  toggleMenu,
}: HeaderViewProps) {
  const navLinks = links.map(({ text, href }) => (
    <Link
      key={href}
      href={href}
      className="rounded-lg px-3 py-2.5 text-[13px] text-[#566960] transition-colors hover:bg-[#edf5f1] hover:text-blue-500 aria-[current=page]:bg-[#edf5f1] aria-[current=page]:text-blue-500"
      onClick={closeMenu}
      aria-current={
        (href === "/" ? pathname === href : pathname.startsWith(href))
          ? "page"
          : undefined
      }
    >
      {text}
    </Link>
  ));
  return (
    <header className="relative z-30 border-b border-gray-200 bg-white/95">
      <div className="mx-auto w-full max-w-[1200px] flex min-h-22 items-center justify-between gap-6 px-6 py-3.5 max-sm:min-h-19 max-sm:gap-3 max-sm:px-5 max-sm:py-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-[23px] font-semibold tracking-[-1px] max-sm:text-xl"
          aria-label="CarePortal home"
        >
          <span
            className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-blue-400 text-[22px] text-white"
            aria-hidden="true"
          >
            +
          </span>
          <span>
            care<span className="text-blue-400">portal</span>
          </span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks}
        </nav>
        <div className="flex items-center gap-3 text-[13px] max-sm:gap-2.5">
          {auth?.user ? (
            <details className="relative">
              <summary className="cursor-pointer p-3 text-[13px]">
                {auth.user.name || "My account"}
              </summary>
              <div className="absolute right-0 min-w-45 rounded-xl border border-gray-200 bg-white p-2 shadow-main [&_a]:block [&_a]:rounded-md [&_a]:px-3.5 [&_a]:py-2.5 [&_a:hover]:bg-[#edf5f1]">
                <Link href="/profile">My profile</Link>
                {auth.user.role !== "user" && (
                  <Link href="/admin">Dashboard</Link>
                )}
                <Link href="/logout">Sign out</Link>
              </div>
            </details>
          ) : (
            <Link
              href="/login"
              className="rounded-lg px-3 py-2.5 text-[13px] text-[#566960] transition-colors hover:bg-[#edf5f1] hover:text-blue-500 aria-[current=page]:bg-[#edf5f1] aria-[current=page]:text-blue-500"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/appointment"
            className="hidden lg:inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-blue-400 bg-blue-400 px-[22px] py-3 text-[13px] font-medium text-white transition hover:bg-blue-600 hover:shadow-sm"
          >
            Book a visit <FontAwesomeIcon icon={faArrowRight} />
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-xl border border-gray-200 lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            onClick={toggleMenu}
          >
            <FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-t border-gray-200 px-6 pt-3 pb-6 lg:hidden"
        >
          {navLinks}
          <Link
            href="/appointment"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-blue-400 bg-blue-400 px-[22px] py-3 text-[13px] font-medium text-white transition hover:bg-blue-600 hover:shadow-sm"
            onClick={closeMenu}
          >
            Book an appointment <FontAwesomeIcon icon={faArrowRight} />
          </Link>
          {!auth?.user && (
            <Link
              href="/register"
              className="rounded-lg px-3 py-2.5 text-[13px] text-[#566960] transition-colors hover:bg-[#edf5f1] hover:text-blue-500 aria-[current=page]:bg-[#edf5f1] aria-[current=page]:text-blue-500"
            >
              Create an account
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
