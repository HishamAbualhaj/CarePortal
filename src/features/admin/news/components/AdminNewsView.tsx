import ActionButtons from "@/components/layouts/dashboard/ActionButtons";
import AdminPanel from "@/components/layouts/dashboard/AdminPanel";
import { Input } from "@/components/ui/Input";
import type AddItemsComponent from "@/features/admin/news/containers/AdminNewsAddItemsContainer";
import type EditItemsComponent from "@/features/admin/news/containers/AdminNewsEditItemsContainer";
import type useAdminNews from "@/hooks/useAdminNews";
import { formNews } from "@/types/adminTypes";
import Link from "next/link";
export type AdminNewsViewProps = ReturnType<typeof useAdminNews> & {
  AddItems: typeof AddItemsComponent;
  EditItems: typeof EditItemsComponent;
};
export default function AdminNewsView({
  records,
  isLoadingData,
  isFetching,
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
  AddItems,
  EditItems,
}: AdminNewsViewProps) {
  return (
    <>
      <div className="mt-5">
        <AdminPanel
          isLoadingData={isLoadingData}
          isRefreshing={isFetching && !isLoadingData}
          columns={[
            { key: "id", label: "No." },
            { key: "image_url", label: "Image" },
            { key: "title", label: "Title" },
            { key: "doctor", label: "Doctor" },
            { key: "description", label: "Description" },
            { key: "created_at", label: "Publish Date" },
            { key: "action", label: "Actions" },
          ]}
          panelTitle="News"
          btnText="Add News"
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
              popupTitle: "Delete News",
              PopupContent: (
                <div className="text-xl py-5">
                  Are you sure you want to delete this news?
                </div>
              ),
              popupActionText: "Delete",
              popupAction: () => onDelete(item as formNews),
            },
            {
              popupTitle: "Edit News",
              PopupContent: (
                <EditItems
                  data={item as formNews}
                  setEditFile={setFile}
                  setData={setEditData}
                />
              ),
              popupActionText: "Edit",
              popupAction: () => onUpdate(),
            },
          ]}
          mainPopup={{
            popupTitle: "Add News",
            PopupContent: (
              <AddItems
                data={addData as formNews}
                setAddFile={setFile}
                setData={setAddData}
              />
            ),
            popupActionText: `${isCreating ? "Loading ... " : "Add"}`,
            popupAction: () => onCreate(),
          }}
          filterContent={(handleChange) => (
            <>
              <Input
                id="title"
                onChange={handleChange}
                placeholder="title"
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
