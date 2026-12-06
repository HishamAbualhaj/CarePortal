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

describe("table loading states", () => {
  const columns = [{ key: "id", label: "No." }, { key: "name", label: "Name" }];

  it("shows placeholders instead of an empty result while the first request is pending", () => {
    const html = renderToStaticMarkup(createElement(Table, {
      columns, data: [], isLoadingData: true,
    }));
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain("Loading records.");
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain("No records to display yet.");
  });

  it("keeps existing records visible during a refresh", () => {
    const html = renderToStaticMarkup(createElement(Table, {
      columns, data: [{ id: "original-id", name: "Existing user" }], isRefreshing: true,
    }));
    expect(html).toContain("Existing user");
    expect(html).toContain("Updating records.");
    expect(html).toContain('aria-busy="true"');
    expect(html).not.toContain('aria-hidden="true"');
  });

  it("shows the empty result only after loading completes", () => {
    const html = renderToStaticMarkup(createElement(Table, { columns, data: [] }));
    expect(html).toContain("No records to display yet.");
    expect(html).toContain('aria-busy="false"');
  });
});
