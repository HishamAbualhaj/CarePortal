import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => {
  const data = new Map<string, Record<string, any>>();
  const update = vi.fn();
  const remove = vi.fn();
  const add = vi.fn(async () => ({ id: "created1" }));
  const query = {
    where: vi.fn(), limit: vi.fn(), get: vi.fn(),
    doc: (id: string) => ({
      get: async () => ({ exists: data.has(id), id, data: () => data.get(id) }),
      update: (values: unknown) => update(id, values),
      delete: () => remove(id),
    }),
    add,
  };
  query.where.mockReturnValue(query);
  query.limit.mockReturnValue(query);
  query.get.mockImplementation(async () => ({
    docs: [...data].map(([id, values]) => ({ id, data: () => values })),
  }));
  return { data, query, update, remove, add, verify: vi.fn() };
});
vi.mock("@/firebase/adminConfig", () => ({
  adminDB: { collection: () => mocks.query },
}));
vi.mock("@/lib/auth/server", () => ({ verifySession: mocks.verify, getSessionUser: vi.fn() }));

import { GET as listContacts, POST as sendContact } from "@/app/api/v1/contact/route";
import { GET as getContact, PUT as updateContact, DELETE as deleteContact } from "@/app/api/v1/contact/[id]/route";
import { GET as listDoctors } from "@/app/api/v1/doctors/route";
import { DELETE as deleteMessage } from "@/app/api/v1/messages/[id]/route";

const contact = { name: "Patient", email: "patient@example.com", subject: "Question", message: "Please contact me." };
const context = (id: string) => ({ params: Promise.resolve({ id }) });
function request(path: string, method = "GET", values?: unknown) {
  return new NextRequest(`https://care.example/api/v1/${path}`, {
    method,
    headers: { Origin: "https://care.example", "Content-Type": "application/json" },
    ...(values === undefined ? {} : { body: JSON.stringify(values) }),
  });
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.data.clear();
  mocks.verify.mockResolvedValue({ uid: "admin1", role: "admin" });
});

describe("versioned contact resource", () => {
  it("accepts public submissions and returns 201 with a resource Location", async () => {
    mocks.verify.mockResolvedValue(null);
    const response = await sendContact(request("contact", "POST", contact));
    expect(response.status).toBe(201);
    expect(response.headers.get("Location")).toBe("/api/v1/contact/created1");
    expect(await response.json()).toMatchObject({ status: true, id: "created1" });
    expect(mocks.add).toHaveBeenCalledWith(expect.objectContaining(contact));
  });
  it("reads GET filters from query parameters without a body", async () => {
    mocks.data.set("contact1", contact);
    const response = await listContacts(request("contact?patient=Patient&date=2026-12-06"));
    expect(response.status).toBe(200);
    expect(mocks.query.where).toHaveBeenCalledWith("patient", "==", "Patient");
    expect(mocks.query.where).toHaveBeenCalledWith("sent_at", "==", "2026-12-06");
    expect((await response.json()).msg).toEqual([{ ...contact, id: "contact1" }]);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });
  it("requires a session to list private contact submissions", async () => {
    mocks.verify.mockResolvedValue(null);
    expect((await listContacts(request("contact"))).status).toBe(401);
  });
  it("prevents patients from viewing contact submissions", async () => {
    mocks.verify.mockResolvedValue({ uid: "patient1", role: "user" });
    expect((await getContact(request("contact/contact1"), context("contact1"))).status).toBe(403);
  });
  it("gets a single contact using its URL ID", async () => {
    mocks.data.set("contact1", contact);
    const response = await getContact(request("contact/contact1?id=another"), context("contact1"));
    expect((await response.json()).msg).toEqual({ ...contact, id: "contact1" });
  });
  it("returns 404 for a missing contact", async () => {
    expect((await getContact(request("contact/missing"), context("missing"))).status).toBe(404);
  });
  it("updates a contact and keeps its patient search field consistent", async () => {
    mocks.data.set("contact1", contact);
    const response = await updateContact(request("contact/contact1", "PUT", { ...contact, name: "New name" }), context("contact1"));
    expect(response.status).toBe(200);
    expect(mocks.update).toHaveBeenCalledWith("contact1", { ...contact, name: "New name", patient: "New name" });
  });
  it("validates contact updates before writing", async () => {
    const response = await updateContact(request("contact/contact1", "PUT", { email: "invalid" }), context("contact1"));
    expect(response.status).toBe(422);
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("deletes using the URL without requiring a JSON body", async () => {
    mocks.data.set("contact1", contact);
    const response = await deleteContact(request("contact/contact1", "DELETE"), context("contact1"));
    expect(response.status).toBe(200);
    expect(mocks.remove).toHaveBeenCalledWith("contact1");
  });
  it("uses the URL ID when the body attempts to target another record", async () => {
    mocks.data.set("contact1", contact);
    mocks.data.set("victim", contact);
    const response = await deleteContact(request("contact/contact1", "DELETE", { id: "victim" }), context("contact1"));
    expect(response.status).toBe(200);
    expect(mocks.remove).toHaveBeenCalledWith("contact1");
  });
});

describe("public doctor directory", () => {
  it("coerces numeric query limits and hides private fields from guests", async () => {
    mocks.verify.mockResolvedValue(null);
    mocks.data.set("doctor1", { name: "Doctor", mobile: "private", diseases: "private", specialization: "Cardiology" });
    const response = await listDoctors(request("doctors?limit=4&speciality=Cardiology"));
    expect(response.status).toBe(200);
    expect(mocks.query.limit).toHaveBeenCalledWith(4);
    expect(mocks.query.where).toHaveBeenCalledWith("specialization", "==", "Cardiology");
    expect((await response.json()).msg).toEqual([{ id: "doctor1", name: "Doctor", specialization: "Cardiology" }]);
  });
  it("rejects invalid query limits", async () => {
    expect((await listDoctors(request("doctors?limit=1000"))).status).toBe(422);
  });
});

describe("unified message deletion", () => {
  it.each([
    ["user", { patient_id: "person1", doctor_id: "doctor2" }],
    ["doctor", { patient_id: "person1", doctor_id: "doctor2" }],
    ["doctor", { patient_id: "patient2", doctor_id: "person1" }],
  ])("allows a %s to delete a message they sent or received", async (role, message) => {
    mocks.verify.mockResolvedValue({ uid: "person1", role });
    mocks.data.set("message1", message);
    const response = await deleteMessage(request("messages/message1", "DELETE"), context("message1"));
    expect(response.status).toBe(200);
  });
  it("rejects a patient deleting another person's message", async () => {
    mocks.verify.mockResolvedValue({ uid: "person1", role: "user" });
    mocks.data.set("message1", { patient_id: "patient2", doctor_id: "person1" });
    expect((await deleteMessage(request("messages/message1", "DELETE"), context("message1"))).status).toBe(403);
    expect(mocks.remove).not.toHaveBeenCalled();
  });
});
