import ActionButtons from "@/components/layouts/dashboard/ActionButtons";
import AdminPanel from "@/components/layouts/dashboard/AdminPanel";
import { Input } from "@/components/ui/Input";
import type EditItemsComponent from "@/features/admin/messages/containers/AdminMessagesEditItemsContainer";
import type useAdminMessages from "@/hooks/useAdminMessages";
import { formMessage } from "@/types/adminTypes";
export type AdminMessagesViewProps = ReturnType<typeof useAdminMessages> & {
  EditItems: typeof EditItemsComponent;
};
export default function AdminMessagesView({
  records,
  isFetching,
  setFilterData,
  applyFilters,
  setEditMessage,
  onUpdate,
  onDelete,
  isLoading,
  EditItems,
}: AdminMessagesViewProps) {
  return (
    <>
      <div className="mt-5">
        {isFetching && (
          <div className="py-2 xl:px-10 px-5 text-xl animate-pulse">
            Loading data ...
          </div>
        )}
        <AdminPanel
          columns={[
            { key: "id", label: "No." },
            { key: "patient", label: "Patient" },
            { key: "doctor", label: "Doctor" },
            { key: "message", label: "Message" },
            { key: "reply", label: "Reply" },
            { key: "action", label: "Actions" },
          ]}
          panelTitle="Messages"
          data={records}
          customAction={(item, setPopUp, tablePopup) => (
            <ActionButtons
              item={item}
              tablePopup={tablePopup}
              setPopUp={setPopUp}
              btns={["edit", "delete"]}
            />
          )}
          tablePopup={(item) => [
            {
              popupTitle: "Delete Message",
              PopupContent: (
                <div className="text-xl py-5">
                  Are you sure you want to delete this message?
                </div>
              ),
              popupActionText: "Delete",
              popupAction: () => onDelete(item as formMessage),
            },
            {
              popupTitle: "Edit Message",
              PopupContent: (
                <EditItems
                  data={item as formMessage}
                  setData={setEditMessage}
                />
              ),
              popupActionText: "Edit",
              popupAction: () => onUpdate(),
            },
          ]}
          filterContent={(handleChange) => (
            <>
              <Input
                id="patient"
                onChange={handleChange}
                placeholder="Patient Name"
                type="text"
              />
            </>
          )}
          setFilterData={setFilterData}
          filterAction={applyFilters}
          isPending={isLoading}
        />
      </div>
    </>
  );
}
