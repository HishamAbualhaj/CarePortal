import ActionButtons from "@/components/layouts/dashboard/ActionButtons";
import Table from "@/components/ui/Table";
import { formAppointment } from "@/types/adminTypes";
import type { ProfileViewProps } from "./ProfileView";
type Props = Pick<ProfileViewProps, "appointments" | "onCancelAppointment">;
export default function ProfileAppointments({
  appointments,
  onCancelAppointment,
}: Props) {
  return (
    <div className="bg-white shadow-main rounded-md p-5">
      <div className="font-bold xl:text-2xl text-xl">Booked appointments</div>
      <div className="mt-3 overflow-auto">
        <Table
          columns={[
            { key: "doctor", label: "Doctor" },
            { key: "date", label: "Date" },
            { key: "time", label: "Time" },
            { key: "message", label: "Message" },
            { key: "action", label: "Delete" },
          ]}
          tablePopup={(item) => [
            {
              popupTitle: "Delete Appointment",
              PopupContent: (
                <div className="text-xl py-5">
                  Are you sure you want to delete this appointment?
                </div>
              ),
              popupActionText: "Delete",
              popupAction: () => onCancelAppointment(item as formAppointment),
            },
          ]}
          customAction={(item, setPopUp, tablePopup) => (
            <ActionButtons
              item={item}
              tablePopup={tablePopup}
              setPopUp={setPopUp}
              btns={["delete"]}
            />
          )}
          data={appointments}
        />
      </div>
    </div>
  );
}
