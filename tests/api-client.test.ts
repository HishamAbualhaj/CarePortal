import { afterEach, describe, it, expect, vi } from "vitest";
import apiRequest from "@/lib/api-client";
import { ApiError } from "@/lib/api-error";
afterEach(()=>vi.unstubAllGlobals());
describe("API client",()=>{
  it("encodes GET filters while preserving existing query parameters", async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json({ status: true, msg: [] }));
    vi.stubGlobal("fetch", fetch);
    await apiRequest("/api/v1/doctors?limit=4", "get", { search: "Ada & Co", country: "", omitted: undefined, zero: 0 });
    expect(fetch.mock.calls[0][0]).toBe("/api/v1/doctors?limit=4&search=Ada+%26+Co&zero=0");
    expect(fetch.mock.calls[0][1].method).toBe("GET");
    expect(fetch.mock.calls[0][1].body).toBeUndefined();
  });
  it("sends resource DELETE requests without a body", async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json({ status: true, msg: "Deleted" }));
    vi.stubGlobal("fetch", fetch);
    await apiRequest("/api/v1/contact/contact1", "DELETE");
    expect(fetch.mock.calls[0][1].body).toBeUndefined();
  });
  it("sends session cookies and JSON without exposing bearer tokens",async()=>{const fetch=vi.fn().mockResolvedValue(Response.json({status:true,msg:"Saved"}));vi.stubGlobal("fetch",fetch);await apiRequest("/api/profile","PUT",{name:"Patient"});const options=fetch.mock.calls[0][1];expect(options.credentials).toBe("same-origin");expect(options.headers).not.toHaveProperty("Authorization");expect(JSON.parse(options.body)).toEqual({name:"Patient"});});
  it("keeps field errors for the form UI",async()=>{vi.stubGlobal("fetch",vi.fn().mockResolvedValue(Response.json({status:false,msg:"Check fields",errors:{email:"Invalid email"}},{status:422})));await expect(apiRequest("/api/test","POST",{})).rejects.toMatchObject({status:422,fields:{email:"Invalid email"}});});
  it("treats legacy HTTP-200 application errors as failures",async()=>{vi.stubGlobal("fetch",vi.fn().mockResolvedValue(Response.json({status:false,msg:"Failed"})));await expect(apiRequest("/api/test")).rejects.toBeInstanceOf(ApiError);});
  it("turns offline errors into actionable feedback",async()=>{vi.stubGlobal("fetch",vi.fn().mockRejectedValue(new TypeError("fetch failed")));await expect(apiRequest("/api/test")).rejects.toMatchObject({status:0,message:expect.stringContaining("connection")});});
  it("handles non-JSON error responses",async()=>{vi.stubGlobal("fetch",vi.fn().mockResolvedValue(new Response("unavailable",{status:503})));await expect(apiRequest("/api/test")).rejects.toMatchObject({status:503});});
});
