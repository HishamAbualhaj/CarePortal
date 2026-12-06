import { createAccount } from "@/lib/server/accounts";
import { apiRoute } from "@/lib/server/api";
export const POST = apiRoute(req => createAccount(req, "doctor"), { roles: ["admin"] });
