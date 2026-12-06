import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
const session=vi.hoisted(()=>({verify:vi.fn()}));
vi.mock("@/lib/auth/server",()=>({verifySession:session.verify}));
import { proxy } from "@/proxy";
function request(path:string){return new NextRequest("https://care.example"+path);}
beforeEach(()=>{ session.verify.mockResolvedValue(null); });
describe("proxy",()=>{
  it("leaves public login available for signed-out visitors",async()=>expect((await proxy(request("/login"))).headers.get("x-middleware-next")).toBe("1"));
  it("redirects a protected page to login with its complete return path",async()=>{const response=await proxy(request("/appointment?doctor=123"));expect(response.status).toBe(307);const url=new URL(response.headers.get("location")!);expect(url.pathname).toBe("/login");expect(url.searchParams.get("next")).toBe("/appointment?doctor=123");});
  it.each([["user","/profile"],["doctor","/admin/appointments"],["admin","/admin/users"]])("redirects an authenticated %s from login",async(role,path)=>{session.verify.mockResolvedValue({uid:"person",role});expect((await proxy(request("/login"))).headers.get("location")).toBe("https://care.example"+path);});
  it("does not let a doctor use administrator pages",async()=>{session.verify.mockResolvedValue({uid:"doctor",role:"doctor"});expect((await proxy(request("/admin/users"))).headers.get("location")).toBe("https://care.example/admin/appointments");});
  it("does not trust a role in an unverified legacy cookie",async()=>{const req=request("/admin/users");req.cookies.set("token","forged-admin-token");expect((await proxy(req)).headers.get("location")).toContain("/login");});
  it("returns a bounded service error when verification is unavailable",async()=>{session.verify.mockRejectedValue(new Error("network unavailable"));const response=await proxy(request("/profile"));expect(response.status).toBe(503);expect(await response.text()).toContain("temporarily unavailable");});
});
