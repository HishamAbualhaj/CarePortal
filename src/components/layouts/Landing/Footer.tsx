import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-blue-900 px-6 pt-14 pb-6 text-[#d7e4de]">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-10 max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-8 max-sm:[&>:first-child]:col-span-full [&_h3]:mb-[18px] [&_h3]:text-[13px] [&_h3]:font-medium [&_h3]:text-white [&_a:not(:first-child)]:block [&_a:not(:first-child)]:py-[5px] [&_a:not(:first-child)]:text-xs [&_a:not(:first-child)]:text-[#bbd0c6] [&_a:hover]:text-white">
          <div><Link href="/" className="inline-flex items-center gap-2.5 whitespace-nowrap text-[23px] font-semibold tracking-[-1px] max-sm:text-xl text-white"><span className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-blue-400 text-[22px] text-white" aria-hidden="true">+</span>careportal</Link>
            <p className="mt-5 max-w-[270px] text-xs leading-7 text-[#bbd0c6]">A little care makes a big difference. Connecting you with the people and services that put your health first.</p>
          </div>
          <div><h3>Your care</h3><Link href="/appointment">Book an appointment</Link><Link href="/doctors">Find a doctor</Link><Link href="/services">Our services</Link></div>
          <div><h3>Explore</h3><Link href="/news">News & insights</Link><Link href="/services/FreeCheckup">Free checkup</Link><Link href="/contact">Get in touch</Link></div>
          <div><h3>Here for you</h3><Link href="/login">Sign in</Link><Link href="/register">Create an account</Link><Link href="/profile">Your health profile</Link></div>
        </div>
        <div className="mt-10 flex justify-between gap-4 border-t border-[#37584d] pt-5 text-[11px] text-[#aac5b7] max-sm:flex-col"><span>&copy; {new Date().getFullYear()} CarePortal. All rights reserved.</span><span>Thoughtful care. Meaningful connections.</span></div>
      </div>
    </footer>
  );
}
