import ActionButtons from "@/components/layouts/dashboard/ActionButtons";
import AdminPanel from "@/components/layouts/dashboard/AdminPanel";
import { Input } from "@/components/ui/Input";
import { formContact } from "@/types/adminTypes";

import type useAdminContacts from "@/hooks/useAdminContacts";
export type AdminContactsViewProps = ReturnType<typeof useAdminContacts>;
export default function AdminContactsView({
  records,
  isLoadingData,
  isFetching,
  setFilterData,
  applyFilters,
  onDelete,
  isLoading,
}: AdminContactsViewProps) {
  return (
    <>
      <div className="mt-5">
        <AdminPanel
          isLoadingData={isLoadingData}
          isRefreshing={isFetching && !isLoadingData}
          columns={[
            { key: "id", label: "No." },
            { key: "patient", label: "Patient" },
            { key: "subject", label: "Subject" },
            { key: "message", label: "Message" },
            { key: "sent_at", label: "Sent At" },
            { key: "action", label: "Actions" },
          ]}
          panelTitle="All Contacts Messages"
          data={records}
          customAction={(item, setPopUp, tablePopup) => (
            <ActionButtons
              item={item}
              tablePopup={tablePopup}
              setPopUp={setPopUp}
              btns={["delete"]}
            />
          )}
          tablePopup={(item) => [
            {
              popupTitle: "Delete Contact",
              PopupContent: (
                <div className="text-xl py-5">
                  Are you sure you want to delete this contact?
                </div>
              ),
              popupActionText: "Delete",
              popupAction: () => onDelete(item as formContact),
            },
          ]}
          filterContent={(handleChange) => (
            <>
              <Input
                id="patient"
                onChange={handleChange}
                placeholder="Username"
                type="text"
              />
              <Input id="date" onChange={handleChange} type="date" />
            </>
          )}
          filterAction={applyFilters}
          setFilterData={setFilterData}
          isPending={isLoading}
        />
      </div>
    </>
  );
}
