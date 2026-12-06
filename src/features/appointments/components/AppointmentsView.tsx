import Table from "@/components/ui/Table";
import type PickItemsComponent from "@/features/appointments/containers/AppointmentsPickItemsContainer";
import type useAppointments from "@/hooks/useAppointments";
import { formAppointment } from "@/types/adminTypes";
export type AppointmentsViewProps = ReturnType<typeof useAppointments> & {
  PickItems: typeof PickItemsComponent;
};
export default function AppointmentsView({
  userContext,
  setPickData,
  appointments,
  isLoading,
  onBook,
  PickItems,
}: AppointmentsViewProps) {
  return (
    <>
      <div className="flex flex-col gap-10">
        <div className="text-black/80 lg:py-[80px] py-[50px] bg-secondary font-bold text-2xl lg:pl-32 pl-10">
          Book An Appointment
        </div>

        <div className="lg:py-[50px] py-[35px] mx-auto w-full max-w-[1200px]">
          <div className="px-5">
            <div className="text-2xl">Book An Appointment</div>
            <div className="text-black/80 mt-3">
              Book an appointment with ease using our simple and intuitive
              system. Whether it's a routine check-up or a specialist
              consultation, you're just a few clicks away. Our scheduling
              feature ensures flexibility, letting you choose the time that
              suits you best. No more waiting in line or lengthy phone calls.
              Reserve your spot now and take control of your health journey.
            </div>
            <div className="mt-8">
              {!userContext.user && (
                <div className="mb-5 rounded-xl border border-gray-200 bg-secondary p-5 text-sm">
                  Sign in to see available appointments and book your visit.
                </div>
              )}
              <Table
                columns={[
                  { key: "id", label: "ID" },
                  { key: "doctor", label: "Doctor" },
                  { key: "date", label: "Date" },
                  { key: "time", label: "Time" },
                  { key: "status", label: "Status" },
                  { key: "action", label: "Pick" },
                ]}
                data={appointments}
                customAction={(item, setPopUp, tablePopup) => (
                  <div
                    onClick={() => {
                      if (tablePopup) setPopUp(tablePopup[0]);
                    }}
                    className="font-bold text-center mx-auto border rounded-sm w-fit py-2 px-5 text-white bg-blue-400 hover:bg-blue-500 transition cursor-pointer"
                  >
                    Pick
                  </div>
                )}
                tablePopup={(item) => [
                  {
                    popupTitle: "Pick an appointment",
                    PopupContent: (
                      <PickItems
                        data={item as formAppointment}
                        setData={setPickData}
                      />
                    ),
                    popupActionText: "Pick",
                    popupAction: () => onBook(),
                  },
                ]}
                isPending={isLoading}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
