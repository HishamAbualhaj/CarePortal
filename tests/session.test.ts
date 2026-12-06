import { beforeEach, describe, expect, it, vi } from "vitest";
const sdk=vi.hoisted(()=>({verify:vi.fn(),get:vi.fn()}));
vi.mock("next/headers",()=>({cookies:async()=>({get:()=>({value:"session"})})}));
vi.mock("@/firebase/adminConfig",()=>({adminAuth:{verifySessionCookie:sdk.verify},adminDB:{collection:()=>({doc:()=>({get:sdk.get})})}}));
import { verifySession, getSessionUser } from "@/lib/auth/server";
beforeEach(()=>{sdk.verify.mockResolvedValue({uid:"patient",role:"user",email:"patient@example.com"});sdk.get.mockResolvedValue({data:()=>({name:"Patient",role:"admin",password:"never-serialize",token:"never-serialize"})});});
describe("server session verification",()=>{
 it("treats a missing cookie as signed out without calling Firebase",async()=>{expect(await verifySession(undefined)).toBeNull();expect(sdk.verify).not.toHaveBeenCalled();});
 it.each(["auth/session-cookie-expired","auth/session-cookie-revoked","auth/argument-error"])("handles %s without throwing or hanging",async code=>{sdk.verify.mockRejectedValue({code});expect(await verifySession("invalid")).toBeNull();});
 it("checks revocation when validating the cookie",async()=>{await verifySession("valid");expect(sdk.verify).toHaveBeenCalledWith("valid",true);});
 it("distinguishes a backend outage from a signed-out user",async()=>{sdk.verify.mockRejectedValue(new Error("network unavailable"));await expect(verifySession("valid")).rejects.toThrow("network unavailable");});
 it("only exposes whitelisted profile fields and trusts verified roles",async()=>{const user=await getSessionUser();expect(user?.role).toBe("user");expect(user?.name).toBe("Patient");expect(user).not.toHaveProperty("password");expect(user).not.toHaveProperty("token");});
 it("bounds a stalled verification request instead of hanging navigation", async()=>{
   vi.useFakeTimers();
   try { sdk.verify.mockImplementation(()=>new Promise(()=>{})); const result=expect(verifySession("stalled")).rejects.toMatchObject({status:503}); await vi.advanceTimersByTimeAsync(8000); await result; }
   finally { vi.useRealTimers(); }
 });

});
