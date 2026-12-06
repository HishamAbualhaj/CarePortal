import { faArrowRight, faCalendarCheck, faCheck, faHeartPulse, faShieldHeart, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import HeroImage from "../../../../public/hero_image.png";
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f1f5ec]" aria-labelledby="hero-title">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid grid-cols-[1.05fr_1fr] items-center gap-9 px-6 pt-[74px] pb-[62px] max-lg:gap-5 max-lg:pt-12 max-sm:grid-cols-1 max-sm:px-5 max-sm:pt-10 max-sm:pb-[30px]">
          <div className="[&_h1]:my-6 [&_h1]:max-w-[590px] [&_h1]:text-[clamp(42px,4.8vw,66px)] [&_h1]:leading-[1.09] [&_h1]:font-medium [&_h1]:tracking-[-0.06em] max-sm:[&_h1]:text-[46px]">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-blue-400"><span className="h-2 w-2 rounded-full bg-blue-400" /> A little care. A healthier you.</span>
            <h1 id="hero-title">Your health.<br />Our heart.<br /><span>Every step of the way.</span></h1>
            <p className="max-w-[435px] text-[15px] leading-[1.9] text-[#63746b]">Care that listens. Specialists you can connect with. A simpler way to look after yourself and the people you love.</p>
            <div className="my-[30px] flex flex-wrap gap-3">
              <Link className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-blue-400 bg-blue-400 px-[22px] py-3 text-[13px] font-medium text-white transition hover:bg-blue-600 hover:shadow-sm" href="/appointment">Book an appointment <FontAwesomeIcon icon={faArrowRight} /></Link>
              <Link className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-[#c9d8cf] px-[22px] py-3 text-[13px] font-medium text-blue-900 transition hover:bg-[#e3eee6]" href="/doctors">Find your doctor</Link>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#63746b]"><FontAwesomeIcon icon={faShieldHeart} className="text-blue-400" /> Thoughtful care, built around you</div>
          </div>
          <div className="relative p-[15px] max-sm:mx-auto max-sm:mt-4 max-sm:w-full max-sm:max-w-[420px]">
            <div className="flex aspect-[1/1.05] items-end overflow-hidden rounded-[180px_180px_22px_22px] bg-[#dce8d8] [&_img]:h-full [&_img]:w-full [&_img]:origin-top-right [&_img]:scale-[1.35] [&_img]:object-cover [&_img]:object-right"><Image src={HeroImage} alt="Healthcare professionals ready to support your care" priority sizes="(max-width: 639px) 90vw, 45vw" /></div>
            <div className="absolute bottom-[46px] -left-4 flex items-center gap-3 rounded-xl border border-[#e1e9df] bg-white px-5 py-4 text-xs shadow-main max-lg:bottom-6 max-lg:left-0 [&_strong]:block [&_strong]:text-sm [&_strong]:font-semibold">
              <span className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-blue-400 text-[22px] text-white"><FontAwesomeIcon icon={faCheck} className="text-sm" /></span>
              <div><strong>People first. Always.</strong><span className="text-gray-600">Here for your everyday health</span></div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6 border-t border-[#d9e3d4] px-6 py-[26px] max-sm:grid-cols-1 max-sm:gap-5 max-sm:px-5 max-sm:py-[25px]">
          {[
            { icon: faCalendarCheck, title: "Care on your schedule", text: "Find a time that works for you", href: "/appointment" },
            { icon: faUserDoctor, title: "Find your specialist", text: "Explore our medical team", href: "/doctors" },
            { icon: faHeartPulse, title: "Start with a checkup", text: "Make room for your well-being", href: "/services/FreeCheckup" },
          ].map((item) => <Link href={item.href} className="flex items-center gap-4 text-[13px] [&+a]:border-l [&+a]:border-[#d9e3d4] [&+a]:pl-[30px] max-sm:[&+a]:border-t max-sm:[&+a]:border-l-0 max-sm:[&+a]:pt-5 max-sm:[&+a]:pl-0 [&_p]:mt-[3px] [&_p]:text-[11px] [&_p]:text-[#63746b] [&>svg]:w-[23px] [&>svg]:text-blue-400 [&>span:last-child]:ml-auto [&>span:last-child]:text-blue-400" key={item.href}>
            <FontAwesomeIcon icon={item.icon} /><div><strong className="font-medium">{item.title}</strong><p>{item.text}</p></div><span aria-hidden="true">&#8599;</span>
          </Link>)}
        </div>
      </div>
    </section>
  );
}
