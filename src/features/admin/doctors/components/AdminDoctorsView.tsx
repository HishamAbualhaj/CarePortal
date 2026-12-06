import AdminPanel from "@/components/layouts/dashboard/AdminPanel";
import { Input, Select } from "@/components/ui/Input";
import type AddDoctorComponent from "@/features/admin/doctors/containers/AdminDoctorsAddDoctorContainer";
import type useAdminDoctors from "@/hooks/useAdminDoctors";
export type AdminDoctorsViewProps = ReturnType<typeof useAdminDoctors> & {
  AddDoctor: typeof AddDoctorComponent;
};
export default function AdminDoctorsView({
  records,
  setFilterData,
  applyFilters,
  addData,
  setAddData,
  setFile,
  onCreate,
  isCreating,
  isFetchingData,
  AddDoctor,
}: AdminDoctorsViewProps) {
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
            { key: "date", label: "Birthday" },
            { key: "city", label: "City" },
            { key: "country_graduation", label: "Country of Graduation" },
            { key: "specialization", label: "specialization" },
            { key: "yearsofexperience", label: "Years of Experience" },
            { key: "decs", label: "description" },
          ]}
          panelTitle="Doctors"
          btnText="Add Doctor"
          mainPopup={{
            popupTitle: "Add Doctor",
            PopupContent: (
              <AddDoctor
                data={addData}
                setData={setAddData}
                setAddFile={setFile}
              />
            ),
            popupActionText: `${isCreating ? "Loading ..." : "Add"}`,
            popupAction: () => onCreate(),
          }}
          data={records}
          filterContent={(handleChange) => (
            <>
              <Input
                id="name"
                onChange={handleChange}
                placeholder="Doctor Name"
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
        />
      </div>
    </>
  );
}
