import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { z } from "zod";
const mocks=vi.hoisted(()=>{
 const data=new Map<string,Record<string,any>>();
 const update=vi.fn();const set=vi.fn();
 const doc=(key:string)=>({id:key.split('/').at(-1),key,get:vi.fn(async()=>({exists:data.has(key),id:key.split('/').at(-1),data:()=>data.get(key)})),set:vi.fn(async(value:Record<string,any>)=>{data.set(key,value);}),update:vi.fn(),delete:vi.fn()});
 return {data,update,set,doc,verify:vi.fn(),sessionUser:vi.fn(),verifyIdToken:vi.fn(),createSessionCookie:vi.fn(),collection:vi.fn((name:string)=>({doc:(id:string)=>doc(name+'/'+id)})),runTransaction:vi.fn(async(fn:(transaction:any)=>Promise<unknown>)=>fn({get:(ref:any)=>ref.get(),update,set}))};
});
vi.mock("@/firebase/adminConfig",()=>({adminAuth:{verifyIdToken:mocks.verifyIdToken,createSessionCookie:mocks.createSessionCookie},adminDB:{collection:mocks.collection,runTransaction:mocks.runTransaction}}));
vi.mock("@/lib/auth/server",()=>({verifySession:mocks.verify,getSessionUser:mocks.sessionUser}));
import { apiRoute, body, success } from "@/lib/server/api";
import { POST as login, DELETE as logout } from "@/app/api/v1/session/route";
import { POST as register } from "@/app/api/v1/auth/register/route";
import { DELETE as cancel } from "@/app/api/v1/appointments/[id]/booking/route";
import { POST as book } from "@/app/api/v1/appointments/[id]/booking/route";
import { PUT as profile } from "@/app/api/v1/profile/route";
import { requireOwner } from "@/lib/server/firestore";
const user={uid:"patient1",role:"user",email:"patient@example.com",auth_time:Math.floor(Date.now()/1000)};
function req(path:string,values:unknown={},method="POST",origin="https://care.example") {return new NextRequest("https://care.example/api/v1/"+path,{method,headers:{"Content-Type":"application/json",Origin:origin},body:JSON.stringify(values)});}
beforeEach(()=>{mocks.data.clear();mocks.verify.mockResolvedValue({...user});mocks.verifyIdToken.mockResolvedValue({...user,auth_time:Math.floor(Date.now()/1000)});mocks.createSessionCookie.mockResolvedValue("server-session-cookie");mocks.sessionUser.mockResolvedValue({...user,name:"Patient"});mocks.data.set("users/patient1",{name:"Patient"});mocks.data.set("appointment/slot1",{doctor_id:"doctor1",status:"available"});});
describe("shared API boundary",()=>{
 it("rejects missing sessions with HTTP 401",async()=>{mocks.verify.mockResolvedValue(null);const handler=vi.fn();const response=await apiRoute(handler)(req("test"));expect(response.status).toBe(401);expect(handler).not.toHaveBeenCalled();});
 it("enforces role checks before executing a mutation",async()=>{const handler=vi.fn();expect((await apiRoute(handler,{roles:["admin"]})(req("test"))).status).toBe(403);expect(handler).not.toHaveBeenCalled();});
 it("rejects cross-site mutations",async()=>{const response=await login(req("session",{token:"id-token"},"POST","https://evil.example"));expect(response.status).toBe(403);expect(mocks.createSessionCookie).not.toHaveBeenCalled();});
 it("returns HTTP 422 with field errors",async()=>{const handler=apiRoute(async request=>{z.object({email:z.string().email()}).parse(await body(request));return success("saved");},{auth:false});const response=await handler(req("test",{email:"invalid"}));expect(response.status).toBe(422);expect((await response.json()).errors.email).toBeTruthy();});
 it("catches rejected asynchronous handlers",async()=>{const spy=vi.spyOn(console,"error").mockImplementation(()=>{});const response=await apiRoute(async()=>{throw new Error("private database details");})(req("test"));expect(response.status).toBe(500);expect(await response.text()).not.toContain("private database");spy.mockRestore();});
 it("reports malformed JSON",async()=>{const handler=apiRoute(async req=>success(await body(req)),{auth:false});const response=await handler(new NextRequest("https://care.example/api/test",{method:"POST",body:"{"}));expect(response.status).toBe(400);});
});
describe("Firebase session exchange",()=>{
 it("exchanges an ID token for an HTTP-only session cookie and user redirect",async()=>{const response=await login(req("session",{token:"firebase-id-token",role:"admin",next:"/admin/users"}));expect(response.status).toBe(200);expect((await response.json()).redirectTo).toBe("/profile");const cookie=response.headers.get("set-cookie")!;expect(cookie).toContain("careportal-session=server-session-cookie");expect(cookie).toMatch(/httponly/i);expect(cookie).toMatch(/samesite=lax/i);expect(cookie).not.toContain("firebase-id-token");expect(mocks.createSessionCookie).toHaveBeenCalledWith("firebase-id-token",{expiresIn:432000000});});
 it.each([["admin","/admin/users"],["doctor","/admin/appointments"]])("uses verified %s claims for redirects",async(role,destination)=>{mocks.verifyIdToken.mockResolvedValue({...user,role,auth_time:Math.floor(Date.now()/1000)});const response=await login(req("session",{token:"token"}));expect((await response.json()).redirectTo).toBe(destination);});
 it("rejects old authentication rather than silently minting a new session",async()=>{mocks.verifyIdToken.mockResolvedValue({...user,auth_time:Math.floor(Date.now()/1000)-3600});expect((await login(req("session",{token:"token"}))).status).toBe(401);expect(mocks.createSessionCookie).not.toHaveBeenCalled();});
 it("rejects an invalid Firebase token",async()=>{mocks.verifyIdToken.mockRejectedValue(new Error("invalid token"));expect((await login(req("session",{token:"invalid"}))).status).toBe(401);});
 it("does not accept a serialized token promise",async()=>{expect((await login(req("session",{token:{}}))).status).toBe(422);expect(mocks.verifyIdToken).not.toHaveBeenCalled();});
 it("clears session cookies even if the session has expired",async()=>{mocks.verify.mockResolvedValue(null);const response=await logout(req("session",{},"DELETE"));expect(response.status).toBe(200);expect(response.headers.get("set-cookie")).toContain("careportal-session=");});
});
describe("registration and profile",()=>{
 const fields={name:"Patient",email:"patient@example.com",mobile:"+970599123456",date:"1990-02-15",gender:"Male",address:"Test address"};
 it("assigns patient ownership and role on the server",async()=>{mocks.data.delete("users/patient1");const response=await register(req("auth/register",{...fields,token:"token",role:"admin",id:"another-person"}));expect(response.status).toBe(201);expect(mocks.set).toHaveBeenCalledWith(expect.objectContaining({key:"users/patient1"}),expect.objectContaining({id:"patient1",role:"user",email:"patient@example.com"}));});
 it("does not overwrite an existing profile during registration",async()=>{expect((await register(req("auth/register",{...fields,token:"token"}))).status).toBe(409);expect(mocks.set).not.toHaveBeenCalled();});
 it("profile changes cannot target a browser-supplied uid or role",async()=>{const response=await profile(req("profile",{...fields,uid:"another-person",role:"admin"},"PUT"));expect(response.status).toBe(200);expect(mocks.collection).toHaveBeenCalledWith("users");});
});
describe("appointment ownership and conflicts",()=>{
 it("uses the session identity instead of a posted patient ID",async()=>{const response=await book(req("pickAppointment",{id:"slot1",patient_id:"victim",patient:"Victim"}), { params: Promise.resolve({ id: "slot1" }) });expect(response.status).toBe(200);expect(mocks.update).toHaveBeenCalledWith(expect.anything(),expect.objectContaining({patient_id:"patient1",patient:"Patient",status:"booked"}));});
 it("does not overwrite an existing booking",async()=>{mocks.data.set("appointment/slot1",{status:"booked",patient_id:"someone-else"});expect((await book(req("pickAppointment",{id:"slot1"}), { params: Promise.resolve({ id: "slot1" }) })).status).toBe(409);expect(mocks.update).not.toHaveBeenCalled();});
 it("reports a slot that no longer exists",async()=>{mocks.data.delete("appointment/slot1");expect((await book(req("pickAppointment",{id:"slot1"}), { params: Promise.resolve({ id: "slot1" }) })).status).toBe(404);});
 it("rejects a doctor editing another doctor's records",()=>expect(()=>requireOwner({doctor_id:"doctor2"},{...user,role:"doctor"} as any)).toThrow("permission"));
 it("cancels a booking transactionally and releases the slot", async()=>{ mocks.data.set("appointment/slot1",{status:"booked",patient_id:"patient1"}); const response=await cancel(req("deleteUserAppointment",{id:"slot1"},"DELETE"), { params: Promise.resolve({ id: "slot1" }) }); expect(response.status).toBe(200); expect(mocks.update).toHaveBeenCalledWith(expect.anything(),expect.objectContaining({status:"available",patient_id:""})); });
 it("does not cancel another patient's booking with a forged patient ID", async()=>{ mocks.data.set("appointment/slot1",{status:"booked",patient_id:"victim"}); const response=await cancel(req("deleteUserAppointment",{id:"slot1",patient_id:"victim"},"DELETE"), { params: Promise.resolve({ id: "slot1" }) }); expect(response.status).toBe(403); expect(mocks.update).not.toHaveBeenCalled(); });
 it("checks the current booking state before cancelling", async()=>{ mocks.data.set("appointment/slot1",{status:"available",patient_id:"patient1"}); expect((await cancel(req("deleteUserAppointment",{id:"slot1"},"DELETE"), { params: Promise.resolve({ id: "slot1" }) })).status).toBe(409); expect(mocks.update).not.toHaveBeenCalled(); });

});
