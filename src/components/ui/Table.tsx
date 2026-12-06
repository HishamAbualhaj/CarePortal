"use client";
import { useState } from "react";

import { PopupProps } from "@/types/AdminPanelProps";
import { colType, tableProps } from "@/types/TableTypes";
import Image from "next/image";
import Popup from "./Popup";

function Table({
  columns,
  customAction,
  data,
  tablePopup,
  isPending,
}: tableProps) {
  const [isPop, setPopUp] = useState<PopupProps | null>(null);

  return (
    <>
      {isPop && (
        <Popup
          popupTitle={isPop.popupTitle}
          PopupContent={isPop.PopupContent}
          popupActionText={isPop.popupActionText}
          popupAction={isPop.popupAction}
          setPopup={setPopUp}
          isPending={isPending}
        />
      )}
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full border-collapse bg-white text-left text-[13px] [&_th]:sticky [&_th]:top-0 [&_th]:border-b [&_th]:border-gray-200 [&_th]:bg-[#eff5f1] [&_th]:p-4 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:tracking-wider [&_th]:whitespace-nowrap [&_th]:text-[#536b5e] [&_th]:uppercase [&_td]:max-w-[400px] [&_td]:border-b [&_td]:border-[#edf1ed] [&_td]:px-4 [&_td]:py-[17px] [&_td]:break-words [&_tbody_tr:hover]:bg-[#f7faf7]">
        <thead>
          <tr>
            {columns.map((column: colType, i: number) => (
              <th
                key={i}
                scope="col"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Boolean(data.length) &&
            data?.map((item: Record<string, any>, rowIndex: number) => {
              const popup = tablePopup?.(item);
              return (
                <tr key={item.id ?? rowIndex}>
                  {columns.map((col) =>
                    col.key === "action" ? null : (
                      <td
                        key={col.key}
                        className="text-wrap"
                      >
                        {col.key === "id" ? rowIndex + 1 : col.key === "image_url" ? (
                          item[col.key] ? (
                            <Image
                              alt="image"
                              width={200}
                              height={200}
                              src={item[col.key]}
                            />
                          ) : (
                            "No Image"
                          )
                        ) : (
                          item[col.key]
                        )}
                      </td>
                    )
                  )}
                  {customAction && (
                    <td>
                      {customAction(item, setPopUp, popup)}
                    </td>
                  )}
                </tr>
              );
            })}
        </tbody>
      </table>
      </div>
      {!Boolean(data.length) && (
        <div className="rounded-xl border border-dashed border-gray-200 bg-white px-6 py-[50px] text-center text-sm text-gray-600">No records to display yet.</div>
      )}
    </>
  );
}

export default Table;
