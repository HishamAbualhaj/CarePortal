import { describe, it, expect } from "vitest";
import { canVisit, roleHome, safeRedirect } from "@/lib/auth/shared";
import { registrationSchema, loginSchema, fieldErrors, appointmentSchema } from "@/lib/validation/schemas";
const valid = { name:"Test Patient",email:"patient@example.com",password:"example123",confirmpass:"example123",mobile:"+970599123456",date:"1990-02-15",gender:"Female",address:"Test address" };
describe("role redirects", () => {
  it.each([["user","/profile"],["admin","/admin/users"],["doctor","/admin/appointments"]] as const)("gives %s a destination",(role,path)=>expect(roleHome(role)).toBe(path));
  it.each(["https://evil.example","//evil.example","/\\evil.example","/login","/register","/logout","/api/session","/admin/users",undefined])("rejects unsafe user return path %s",path=>expect(safeRedirect(path,"user")).toBe("/profile"));
  it("preserves a permitted appointment query",()=>expect(safeRedirect("/appointment?doctor=123","user")).toBe("/appointment?doctor=123"));
  it("returns doctors to their own workspace",()=>{expect(safeRedirect("/admin/users","doctor")).toBe("/admin/appointments");expect(canVisit("/admin/messages","doctor")).toBe(true);expect(canVisit("/admin/messages-fake","doctor")).toBe(false);});
});
describe("form validation",()=>{
  it("accepts a valid registration",()=>expect(registrationSchema.safeParse(valid).success).toBe(true));
  it.each([['email','bad-email'],['password','123'],['confirmpass','different'],['name',' '],['mobile','invalid'],['mobile','-------'],['date','2099-01-01'],['date','2026-02-30'],['gender',''],['address','']])("returns a field error for invalid %s",(field,value)=>{const parsed=registrationSchema.safeParse({...valid,[field]:value});expect(parsed.success).toBe(false);if(!parsed.success)expect(fieldErrors(parsed.error)[field]).toBeTruthy();});
  it("requires a confirmation password",()=>{ const parsed=registrationSchema.safeParse({...valid,password:"",confirmpass:""}); expect(parsed.success).toBe(false); if(!parsed.success)expect(fieldErrors(parsed.error).confirmpass).toBeTruthy(); });
  it("validates login fields before contacting Firebase",()=>{const parsed=loginSchema.safeParse({email:"",password:""});expect(parsed.success).toBe(false);if(!parsed.success)expect(Object.keys(fieldErrors(parsed.error))).toEqual(expect.arrayContaining(["email","password"]));});
  it("normalizes email whitespace and strips account roles",()=>{const result=registrationSchema.parse({...valid,email:"  patient@example.com  ",role:"admin"});expect(result.email).toBe("patient@example.com");expect(result).not.toHaveProperty("role");});
  it("ignores browser-supplied appointment booking status",()=>{expect(appointmentSchema.parse({doctor_id:"doc1",date:"2026-12-10",time:"12:30",status:"booked"})).not.toHaveProperty("status");});
});
