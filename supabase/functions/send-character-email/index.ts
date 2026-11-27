import { handleSheetEmail } from "../_shared/sheet-email.ts";

Deno.serve((req) => handleSheetEmail(req, "character"));