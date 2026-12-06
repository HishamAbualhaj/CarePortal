import { afterEach, describe, it, expect, vi } from "vitest";
import { doctorsService } from "@/services/doctors";
import { profileService } from "@/services/profile";
import { appointmentsService } from "@/services/appointments";
import { sessionService } from "@/services/session";
import { queryKeys } from "@/lib/query-keys";
import { QueryClient } from "@tanstack/react-query";
afterEach(() => vi.unstubAllGlobals());
describe("resource services and query scopes", () => {
  it("serializes doctor search filters without presentation dependencies", async () => {
    const fetch = vi
      .fn()
      .mockResolvedValue(
        Response.json({ status: true, msg: [{ id: "d1", name: "Doctor" }] }),
      );
    vi.stubGlobal("fetch", fetch);
    const result = await doctorsService.search({
      speciality: "Cardiology",
      search: "Ada",
    });
    expect(result.msg[0].id).toBe("d1");
    expect(fetch.mock.calls[0][0]).toBe("/api/v1/doctors?speciality=Cardiology&search=Ada");
    expect(fetch.mock.calls[0][1].method).toBe("GET");
    expect(fetch.mock.calls[0][1].body).toBeUndefined();
  });
  it.each([
    ["profile", "/api/v1/profile", "PUT"],
    ["cancel", "/api/v1/appointments/slot1/booking", "DELETE"],
    ["session", "/api/v1/session", "POST"],
  ])("uses the versioned %s API contract", async (resource, url, method) => {
    const fetch = vi
      .fn()
      .mockResolvedValue(Response.json({ status: true, msg: {} }));
    vi.stubGlobal("fetch", fetch);
    if (resource === "profile")
      await profileService.update({ name: "Patient" });
    else if (resource === "cancel")
      await appointmentsService.cancel({ id: "slot1" });
    else await sessionService.start("resolved-token", "/appointment");
    expect(fetch.mock.calls[0][0]).toBe(url);
    expect(fetch.mock.calls[0][1].method).toBe(method);
  });
  it("isolates filtered searches and private patient data", () => {
    expect(queryKeys.doctors.search({ search: "Ada" })).not.toEqual(
      queryKeys.doctors.search({ search: "Ben" }),
    );
    expect(queryKeys.appointments.booked("patient1")).not.toEqual(
      queryKeys.appointments.booked("patient2"),
    );
    expect(queryKeys.messages.mine("patient1")).not.toEqual(
      queryKeys.messages.mine("patient2"),
    );
  });
  it("invalidates directory, options, and filtered queries together", async () => {
    const client = new QueryClient();
    const search = queryKeys.doctors.search({ search: "Ada" });
    const options = queryKeys.doctors.list("admin", {});
    client.setQueryData(search, []);
    client.setQueryData(options, []);
    await client.invalidateQueries({ queryKey: queryKeys.doctors.all });
    expect(client.getQueryState(search)?.isInvalidated).toBe(true);
    expect(client.getQueryState(options)?.isInvalidated).toBe(true);
    client.clear();
  });
});
