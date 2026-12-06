import ProfileAppointments from "./ProfileAppointments";
import ProfileDetails from "./ProfileDetails";
import ProfileMessages from "./ProfileMessages";

import type useProfile from "@/hooks/useProfile";
export type ProfileViewProps = ReturnType<typeof useProfile>;
export default function ProfileView(props: ProfileViewProps) {
  return (
    <>
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-10">
        <div className="text-4xl font-bold py-5 after:absolute after:left-0 relative after:bottom-0 after:bg-black/80 md:after:w-[500px] after:w-[300px] after:h-[2px] text-black/80">
          Profile
        </div>
        <div className="flex flex-col gap-5 mt-10">
          <ProfileDetails {...props} />
          <ProfileAppointments {...props} />
          <ProfileMessages {...props} />
        </div>
      </div>
    </>
  );
}
