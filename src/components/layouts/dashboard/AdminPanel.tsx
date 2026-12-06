"use client";
import Button from "@/components/ui/Button";
import Popup from "@/components/ui/Popup";
import Table from "@/components/ui/Table";
import { adminPanelProps, PopupProps } from "@/types/AdminPanelProps";
import {
	faFilter,
	faPlus
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
function AdminPanel({
  columns,
  customAction,
  panelTitle,
  btnText,
  tablePopup,
  mainPopup,
  data,
  filterContent,
  isPending,
  isLoadingData = false,
  isRefreshing = false,
  filterAction,
  setFilterData,
}: adminPanelProps) {
  const [filter, setFilter] = useState<boolean>(false);

  const [isPop, setPopUp] = useState<PopupProps | null>(null);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;

    setFilterData?.((prev) => ({
      ...prev,
      [id]: value,
    }));
  };
  return (
    <div className="flex flex-col gap-10">
      <div className="xl:px-10 px-5">
        {isPop && (
          <Popup
            popupTitle={mainPopup?.popupTitle}
            PopupContent={mainPopup?.PopupContent}
            popupActionText={mainPopup?.popupActionText}
            popupAction={mainPopup?.popupAction}
            setPopup={setPopUp}
            isPending={isPending}
          />
        )}
        <div className="bg-white p-5 pt-0 shadow-main rounded-2xl border border-gray-200">
          <div className="flex flex-col">
            <div className="flex flex-wrap gap-4 items-center justify-between py-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-black font-bold text-xl">{panelTitle}</div>
                <span aria-hidden="true" className="flex min-h-6 items-center gap-2 text-xs text-gray-600">
                  {(isLoadingData || isRefreshing) && <><span className="h-2 w-2 rounded-full bg-blue-400 motion-safe:animate-pulse" />{isLoadingData ? "Loading records" : "Updating records"}</>}
                </span>
              </div>

              {btnText && (
                <Button
                  icon={<FontAwesomeIcon icon={faPlus} />}
                  onClick={() => {
                    setPopUp({} as PopupProps);
                  }}
                  text={btnText}
                />
              )}
            </div>

            <button
              type="button"
              aria-expanded={filter}
              onClick={() => {
                setFilter(!filter);
              }}
              className="pb-5 flex items-center gap-2 w-fit"
            >
              <div className="px-5 py-2 cursor-pointer rounded-md text-lg bg-gray-200 text-gray-800 flex gap-2 items-center">
                <FontAwesomeIcon icon={faFilter} />
                Filters
              </div>
            </button>
            {filter && (
              <div className="flex max-md:flex-col gap-4 pb-5">
                {filterContent && filterContent(handleChange)}
                <Button
                  onClick={() => {
                    filterAction?.();
                  }}
                  text="Filter"
                  disabled={isLoadingData || isRefreshing}
                />
              </div>
            )}
            <div className="overflow-auto h-[500px]">
              <Table
                columns={columns}
                customAction={customAction}
                data={data}
                tablePopup={tablePopup}
                isPending={isPending}
                isLoadingData={isLoadingData}
                isRefreshing={isRefreshing}
              />
            </div>
            <div className="flex justify-between gap-4 border-t border-gray-200 pt-5 text-xs text-gray-600">
              <span>{isLoadingData ? "Preparing records…" : `${data.length} ${data.length === 1 ? "record" : "records"}`}</span>
              <span>CarePortal management</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
