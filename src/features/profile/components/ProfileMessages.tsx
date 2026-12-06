import ActionButtons from "@/components/layouts/dashboard/ActionButtons";
import Table from "@/components/ui/Table";
import { formMessage } from "@/types/adminTypes";
import type { ProfileViewProps } from "./ProfileView";
type Props = Pick<ProfileViewProps, "messages" | "onDeleteMessage">;
export default function ProfileMessages({ messages, onDeleteMessage }: Props) {
  return (
    <div className="bg-white shadow-main  rounded-md p-5">
      <div className="font-bold xl:text-2xl text-xl">
        Telemedicine consultation
      </div>
      <div className="mt-3 overflow-auto">
        <Table
          columns={[
            { key: "doctor", label: "Doctor" },
            { key: "message", label: "Message" },
            { key: "reply", label: "Dr.message" },
            { key: "sent_at", label: "Sent at" },
            { key: "action", label: "Delete" },
          ]}
          tablePopup={(item) => [
            {
              popupTitle: "Delete Appointment",
              PopupContent: (
                <div className="text-xl py-5">
                  Are you sure you want to delete this message?
                </div>
              ),
              popupActionText: "Delete",
              popupAction: () => onDeleteMessage(item as formMessage),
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
          data={messages}
        />
      </div>
    </div>
  );
}
