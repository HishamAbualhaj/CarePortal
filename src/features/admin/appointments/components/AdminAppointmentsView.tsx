import ActionButtons from "@/components/layouts/dashboard/ActionButtons";
import AdminPanel from "@/components/layouts/dashboard/AdminPanel";
import { Input, Select } from "@/components/ui/Input";
import type AddItemsComponent from "@/features/admin/appointments/containers/AdminAppointmentsAddItemsContainer";
import type EditItemsComponent from "@/features/admin/appointments/containers/AdminAppointmentsEditItemsContainer";
import type useAdminAppointments from "@/hooks/useAdminAppointments";
import { formAppointment } from "@/types/adminTypes";
export type AdminAppointmentsViewProps = ReturnType<
  typeof useAdminAppointments
> & {
  AddItems: typeof AddItemsComponent;
  EditItems: typeof EditItemsComponent;
};
export default function AdminAppointmentsView({
  user,
  records,
  isFetching,
  setFilterData,
  applyFilters,
  addAppointment,
  setAddAppointment,
  setEditAppointment,
  onCreate,
  isCreating,
  onUpdate,
  onDelete,
  isLoading,
  doctorOptions,
  hasDoctorOptions,
  areDoctorsLoading,
  AddItems,
  EditItems,
}: AdminAppointmentsViewProps) {
  return (
    <>
      <div className="mt-5">
        {(isFetching || areDoctorsLoading) && (
          <div className="py-2 xl:px-10 px-5 text-xl animate-pulse">
            Loading data ...
          </div>
        )}
        {hasDoctorOptions && (
          <AdminPanel
            columns={[
              { key: "id", label: "No." },
              { key: "doctor", label: "Doctor" },
              { key: "patient", label: "Patient" },
              { key: "date", label: "Date" },
              { key: "time", label: "Time" },
              { key: "status", label: "Status" },
              { key: "message", label: "Message" },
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
                popupTitle: "Delete Appointment",
                PopupContent: (
                  <div className="text-xl py-5">
                    Are you sure you want to delete this appointment?
                  </div>
                ),
                popupActionText: "Delete",
                popupAction: () => onDelete(item as formAppointment),
              },
              {
                popupTitle: "Edit Appointment",
                PopupContent: (
                  <EditItems
                    doctorData={doctorOptions}
                    data={item as formAppointment}
                    setData={setEditAppointment}
                    user_data={{
                      role: user?.user?.role ?? "",
                      doctor_id: user?.user?.uid ?? "",
                    }}
                  />
                ),
                popupActionText: "Edit",
                popupAction: () => onUpdate(),
              },
            ]}
            panelTitle="All Appointments"
            btnText="Add Appointment"
            mainPopup={{
              popupTitle: "Add Appointment",
              PopupContent: (
                <AddItems
                  doctorData={doctorOptions}
                  data={addAppointment}
                  setData={setAddAppointment}
                  user_data={{
                    role: user?.user?.role ?? "",
                    doctor_id: user?.user?.uid ?? "",
                  }}
                />
              ),
              popupActionText: `${isCreating ? "Loading ..." : "Add"}`,
              popupAction: () => onCreate(),
            }}
            data={records}
            filterContent={(handleChange) => (
              <>
                <Select onChange={handleChange} id="status">
                  <option value="">Select value</option>
                  <option value="booked">booked</option>
                  <option value="available">available</option>
                </Select>
                <Input id="date" onChange={handleChange} type="date" />
              </>
            )}
            setFilterData={setFilterData}
            filterAction={applyFilters}
            isPending={isLoading}
          />
        )}
      </div>
    </>
  );
}
