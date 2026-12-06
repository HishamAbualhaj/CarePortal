import {
	faBone,
	faBowlFood,
	faBrain,
	faEarListen,
	faEye,
	faFlask,
	faHandSparkles,
	faHeartbeat,
	faLungs,
	faRibbon,
	faToilet,
	faVenus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Title from "../../ui/Title";
function Sections() {
  const sections = [
    { key: 1, text: "Neurology", icon: faBrain },
    { key: 2, text: "Bones", icon: faBone },
    { key: 3, text: "Oncology", icon: faRibbon },
    { key: 4, text: "Otorhinolaryngology", icon: faEarListen },
    { key: 5, text: "Ophthalmology", icon: faEye },
    { key: 6, text: "Cardiovascular", icon: faHeartbeat },
    { key: 7, text: "Pulmonology", icon: faLungs },
    { key: 8, text: "Renal Medicine", icon: faFlask },
    { key: 9, text: "Gastroenterology", icon: faBowlFood },
    { key: 10, text: "Urology", icon: faToilet },
    { key: 11, text: "Dermatology", icon: faHandSparkles },
    { key: 12, text: "Gynaecology", icon: faVenus },
  ];
  return (
    <div className="mx-auto max-w-[992px] text-center px-5">
      <Title title="care for every chapter" subtitle="Find the care you need." />
      <div className="mt-9 grid grid-cols-4 gap-3 max-sm:grid-cols-2">
        {sections.map((section) => (
          <Link
            href="/doctors"
            key={section.key}
            className="flex min-h-[135px] flex-col items-center justify-center gap-[15px] rounded-xl border border-gray-200 bg-white px-3 py-6 text-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-main motion-reduce:transform-none [&_svg]:h-[25px] [&_svg]:w-[30px] [&_svg]:text-blue-400"
          >
            <FontAwesomeIcon className="text-lg text-cyan-500" icon={section.icon} />
            {section.text}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Sections;
