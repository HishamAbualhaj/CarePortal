import { faHeartPulse } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function ImageFallBack({ w = "100%", h = "300px" }) {
  return <div style={{ width: w, height: h }} className="flex max-w-full items-center justify-center overflow-hidden rounded-xl bg-[#e8f0e9] text-[#9bb9a9] [&_svg]:size-16 [&_svg]:opacity-65" aria-hidden="true"><FontAwesomeIcon icon={faHeartPulse} /></div>;
}
