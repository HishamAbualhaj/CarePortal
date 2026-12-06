import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, vi } from "vitest";
import DoctorsView from "@/features/doctors/components/DoctorsView";
import ProfileView from "@/features/profile/components/ProfileView";
describe("presentation components", () => {
  it("renders the doctors directory from props without a query provider", () => {
    const html = renderToStaticMarkup(
      createElement(DoctorsView, {
        searchData: { search: "", country: "", speciality: "", gender: "" },
        doctors: [
          { id: "doctor1", name: "Ada Example", specialization: "Cardiology" },
        ],
        isLoading: false,
        isError: false,
        handleChange: vi.fn(),
        clearFilters: vi.fn(),
      }),
    );
    expect(html).toContain("Ada Example");
    expect(html).toContain("/doctors/doctor1");
  });
  it("renders an empty directory without making requests", () => {
    const html = renderToStaticMarkup(
      createElement(DoctorsView, {
        searchData: { search: "", country: "", speciality: "", gender: "" },
        doctors: [],
        isLoading: false,
        isError: false,
        handleChange: vi.fn(),
        clearFilters: vi.fn(),
      }),
    );
    expect(html).toContain("No doctors match your search");
  });
  it("composes profile sections entirely from supplied data and actions", () => {
    const html = renderToStaticMarkup(
      createElement(ProfileView, {
        user: {
          uid: "patient1",
          name: "Test Patient",
          email: "patient@example.com",
          role: "user",
          emailVerified: true,
        },
        userData: {
          name: "Test Patient",
          email: "patient@example.com",
          mobile: "+970599123456",
          date: "1990-01-01",
          gender: "Male",
          address: "Test address",
          image_url: "",
        },
        userImage: undefined,
        errors: {},
        isPending: false,
        isResettingPassword: false,
        handleChange: vi.fn(),
        handleFileChange: vi.fn(),
        appointments: [],
        messages: [],
        onSave: vi.fn(),
        onResetPassword: vi.fn(),
        onCancelAppointment: vi.fn(),
        onDeleteMessage: vi.fn(),
      }),
    );
    expect(html).toContain("Test Patient");
    expect(html).toContain("Booked appointments");
    expect(html).toContain("Telemedicine consultation");
  });
});
