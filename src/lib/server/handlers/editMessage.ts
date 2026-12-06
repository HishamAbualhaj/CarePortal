import { apiRoute, requestInput, success } from "@/lib/server/api";
import { record, requireOwner } from "@/lib/server/firestore";
import { idSchema } from "@/lib/validation/schemas";
import { z } from "zod";
export const PUT = apiRoute(async (req, user, params) => {
  const input = z.object({ id: idSchema, reply: z.string().trim().min(1, "Enter your reply.").max(5000) }).parse(await requestInput(req, params));
  const { ref, data } = await record("messages", input.id); requireOwner(data, user);
  await ref.update({ reply: input.reply }); return success("Reply saved successfully.");
}, { roles: ["admin", "doctor"] });
