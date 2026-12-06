import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import Table from "@/components/ui/Table";

describe("table row numbers", () => {
  it("displays sequential numbers while passing original records to actions and modals", () => {
    const records = [
      { id: "2V8ZT88Nm2erxobstI9yBXQR1Ax2", name: "First user" },
      { id: "another-database-id", name: "Second user" },
    ];
    const customAction = vi.fn((_record: Record<string, unknown>) => createElement("button", { type: "button" }, "Edit"));
    const tablePopup = vi.fn((_record?: Record<string, unknown>) => []);
    const html = renderToStaticMarkup(createElement(Table, {
      columns: [{ key: "id", label: "No." }, { key: "name", label: "Name" }, { key: "action", label: "Actions" }],
      data: records,
      customAction,
      tablePopup,
    }));

    expect(html).toMatch(/<td[^>]*>1<\/td>/);
    expect(html).toMatch(/<td[^>]*>2<\/td>/);
    for (const [index, record] of records.entries()) {
      expect(html).not.toContain(record.id);
      expect(customAction.mock.calls[index][0]).toBe(record);
      expect(tablePopup.mock.calls[index][0]).toBe(record);
    }
    expect(records[0].id).toBe("2V8ZT88Nm2erxobstI9yBXQR1Ax2");
  });
});
