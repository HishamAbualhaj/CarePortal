import ActionButtons from "@/components/layouts/dashboard/ActionButtons";
import AdminPanel from "@/components/layouts/dashboard/AdminPanel";
import { Input, Select } from "@/components/ui/Input";
import type AddItemsComponent from "@/features/admin/users/containers/AdminUsersAddItemsContainer";
import type EditItemsComponent from "@/features/admin/users/containers/AdminUsersEditItemsContainer";
import type useAdminUsers from "@/hooks/useAdminUsers";
import { formUser as formData } from "@/types/adminTypes";
export type AdminUsersViewProps = ReturnType<typeof useAdminUsers> & {
  AddItems: typeof AddItemsComponent;
  EditItems: typeof EditItemsComponent;
};
export default function AdminUsersView({
  records,
  setFilterData,
  applyFilters,
  setFile,
  addData,
  setAddData,
  setEditData,
  onCreate,
  isCreating,
  onUpdate,
  onDelete,
  isLoading,
  isFetchingData,
  AddItems,
  EditItems,
}: AdminUsersViewProps) {
  return (
    <>
      <div className="mt-5">
        {isFetchingData && (
          <div className="py-2 xl:px-10 px-5 text-xl animate-pulse">
            Loading data ...
          </div>
        )}
        <AdminPanel
          columns={[
            { key: "id", label: "No." },
            { key: "image_url", label: "Image" },
            { key: "name", label: "Name" },
            { key: "email", label: "Email" },
            { key: "mobile", label: "Mobile" },
            { key: "gender", label: "Gender" },
            { key: "status", label: "Status" },
            { key: "date", label: "Birthday" },
            { key: "diseases", label: "Diseases" },
            { key: "action", label: "Actions" },
          ]}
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
              popupTitle: "Delete User",
              PopupContent: (
                <div className="text-xl py-5">
                  Are you sure you want to delete this user ?
                </div>
              ),
              popupActionText: "Delete",
              popupAction: () => onDelete(item as formData),
            },
            {
              popupTitle: "Edit User",
              PopupContent: (
                <EditItems
                  setEditFile={setFile}
                  setData={setEditData}
                  data={item as formData}
                />
              ),
              popupActionText: "Edit",
              popupAction: () => onUpdate(),
            },
          ]}
          btnText="Add User"
          mainPopup={{
            popupTitle: "Add User",
            PopupContent: (
              <AddItems
                setAddFile={setFile}
                setData={setAddData}
                data={addData as formData}
              />
            ),
            popupActionText: `${isCreating ? "Loading ... " : "Add user"}`,
            popupAction: () => onCreate(),
          }}
          data={records}
          panelTitle="Users"
          filterContent={(handleChange) => (
            <>
              <Input
                id="name"
                onChange={handleChange}
                placeholder="Username"
                type="text"
              />
              <Select onChange={handleChange} id="gender">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </Select>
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
