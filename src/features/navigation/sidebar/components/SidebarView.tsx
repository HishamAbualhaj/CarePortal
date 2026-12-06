import {
  faAddressBook,
  faArrowLeft,
  faArrowRight,
  faBars,
  faCalendarCheck,
  faMessage,
  faNewspaper,
  faUserDoctor,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

import type useSidebar from "@/hooks/useSidebar";
export type SidebarViewProps = ReturnType<typeof useSidebar>;
export default function SidebarView({
  adminRoute,
  pathname,
  isTranslate,
  minimize,
  role,
  toggleNavigation,
  toggleMinimized,
}: SidebarViewProps) {
  const adminItems = [
    {
      text: "Users",
      icon: <FontAwesomeIcon icon={faUsers} />,
      link: `${adminRoute}/users`,
    },
    {
      text: "Doctors",
      icon: <FontAwesomeIcon icon={faUserDoctor} />,
      link: `${adminRoute}/doctors`,
    },
    {
      text: "Appointments",
      icon: <FontAwesomeIcon icon={faCalendarCheck} />,
      link: `${adminRoute}/appointments`,
    },
    {
      text: "Messages",
      icon: <FontAwesomeIcon icon={faMessage} />,
      link: `${adminRoute}/messages`,
    },
    {
      text: `News`,
      icon: <FontAwesomeIcon icon={faNewspaper} />,
      link: `${adminRoute}/news`,
    },
    {
      text: `Contacts`,
      icon: <FontAwesomeIcon icon={faAddressBook} />,
      link: `${adminRoute}/contacts`,
    },
  ];
  const doctorItems = [
    {
      text: "Appointments",
      icon: <FontAwesomeIcon icon={faCalendarCheck} />,
      link: `${adminRoute}/appointments`,
    },
    {
      text: "Messages",
      icon: <FontAwesomeIcon icon={faMessage} />,
      link: `${adminRoute}/messages`,
    },
    {
      text: `News`,
      icon: <FontAwesomeIcon icon={faNewspaper} />,
      link: `${adminRoute}/news`,
    },
  ];
  return (
    <>
      <button
        type="button"
        aria-label="Toggle dashboard navigation"
        aria-expanded={isTranslate}
        onClick={toggleNavigation}
        className="lg:hidden absolute z-50 min-h-16"
      >
        <FontAwesomeIcon className="text-xl mt-5 px-5" icon={faBars} />
      </button>

      <div
        className={`z-40 min-h-dvh bg-blue-900 text-[#c0d6c9] [&_a]:mx-2.5 [&_a]:rounded-lg [&_a:hover]:bg-[#244b40] [&_a[aria-current=page]]:border-r-[3px] [&_a[aria-current=page]]:border-blue-300 [&_a[aria-current=page]]:bg-[#2a5749] [&_a[aria-current=page]]:text-white shadow-main max-lg:absolute transition max-lg:min-h-[calc(100dvh-80px)] ${
          isTranslate
            ? "translate-x-0"
            : "max-lg:-translate-x-full max-lg:invisible"
        } max-lg:mt-[80px]`}
      >
        <div className="flex flex-col gap-5">
          <div
            className={`flex gap-2 bg-[#13352e] items-center ${
              !minimize ? "px-10 py-5" : "px-5 py-5"
            } `}
          >
            {!minimize && (
              <div className="font-bold text-xl text-center flex-1">
                careportal
              </div>
            )}

            <button
              type="button"
              aria-label={minimize ? "Expand sidebar" : "Collapse sidebar"}
              onClick={toggleMinimized}
              className="max-lg:hidden"
            >
              <FontAwesomeIcon
                className="cursor-pointer hover:bg-gray-300 hover:text-black transition rounded-md p-2"
                icon={!minimize ? faArrowLeft : faArrowRight}
              />
            </button>
          </div>

          <div className="">
            {!minimize && (
              <div className="flex text-xl bg-[#13352e] py-3 px-3 justify-center">
                Care management
              </div>
            )}

            <div className="mt-2">
              <div className="flex flex-col gap-2">
                {role === "admin"
                  ? adminItems.map((item, i) => (
                      <Link
                        href={item.link}
                        aria-label={item.text}
                        aria-current={
                          pathname === item.link ? "page" : undefined
                        }
                        key={i}
                        className={`flex ${
                          !minimize
                            ? "px-5 py-3 text-[15px]"
                            : "justify-center px-3 py-3 text-xl"
                        } items-center gap-2 hover:bg-[#13352e] hover:text-white cursor-pointer `}
                      >
                        {item.icon}
                        {!minimize && item.text}
                      </Link>
                    ))
                  : doctorItems.map((item, i) => (
                      <Link
                        href={item.link}
                        aria-label={item.text}
                        aria-current={
                          pathname === item.link ? "page" : undefined
                        }
                        key={i}
                        className={`flex ${
                          !minimize
                            ? "px-5 py-3 text-[15px]"
                            : "justify-center px-3 py-3 text-xl"
                        } items-center gap-2 hover:bg-[#13352e] hover:text-white cursor-pointer `}
                      >
                        {item.icon}
                        {!minimize && item.text}
                      </Link>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
