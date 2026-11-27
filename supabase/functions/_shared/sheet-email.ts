import { Resend } from "https://esm.sh/resend@2.0.0";
import { z } from "npm:zod@3.25.76";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";

const ADMIN_EMAIL = "steampunk.barok@gmail.com";
const schema = z.object({
  contactEmail: z.string().email().max(254),
  language: z.enum(["fr", "en", "nl"]).default("fr"),
  pdfBase64: z.string().min(100).max(20000000).regex(/^[A-Za-z0-9+/]+={0,2}$/),
  nomTI: z.string().trim().min(1).max(200).optional(),
  factionName: z.string().trim().min(1).max(200).optional(),
  faction: z.string().max(200).optional(),
});
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] || c));

export async function handleSheetEmail(req: Request, kind: "character" | "faction"): Promise<Response> {
  const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return json({ error: "A valid email address, language and populated PDF are required." }, 400);
    const { contactEmail, language, pdfBase64 } = parsed.data;
    const authHeader = req.headers.get("Authorization");
    if (kind === "faction" || parsed.data.faction) {
      if (!authHeader?.startsWith("Bearer ")) return json({ error: "Sign-in required" }, 401);
      const client = createClient(Deno.env.get("SUPABASE_URL") || "", Deno.env.get("SUPABASE_ANON_KEY") || "");
      const { data, error } = await client.auth.getUser(authHeader.slice(7));
      if (error || !data.user || !data.user.email_confirmed_at) return json({ error: "Verified account required" }, 401);
    }
    const name = kind === "character" ? parsed.data.nomTI : parsed.data.factionName;
    if (!name || !atob(pdfBase64.slice(0, 8)).startsWith("%PDF-")) return json({ error: "Invalid sheet PDF" }, 400);
    const copy = {
      fr: { brand: "Barok GN", character: "Fiche de personnage", faction: "Fiche de faction", hello: "Bonjour,", text: "Votre fiche complète se trouve dans le PDF joint à cet email. Une copie est également envoyée à l’organisation.", reminder: "Sauvegardez toujours ce PDF et imprimez vous-même votre fiche avant l’événement.", admin: "Copie pour l’organisation", fallback: "À transférer", failure: "L’envoi direct a échoué. Merci de transmettre le PDF joint à son destinataire." },
      en: { brand: "Barok Larp", character: "Character sheet", faction: "Faction sheet", hello: "Hello,", text: "Your complete sheet is attached to this email as a PDF. A copy is also sent to the organisers.", reminder: "Always save this PDF and print your own sheet before the event.", admin: "Organisers’ copy", fallback: "Please forward", failure: "Direct sending failed. Please forward the attached PDF to its recipient." },
      nl: { brand: "Barok Larp", character: "Personageblad", faction: "Factieblad", hello: "Hallo,", text: "Je volledige blad vind je als PDF in de bijlage. De organisatie ontvangt ook een kopie.", reminder: "Bewaar deze PDF altijd en druk je blad zelf af vóór het evenement.", admin: "Kopie voor de organisatie", fallback: "Door te sturen", failure: "De rechtstreekse verzending is mislukt. Stuur de PDF in de bijlage door naar de ontvanger." },
    }[language];
    const title = copy[kind];
    const html = `<html lang="${language}"><body style="background:#ffffff;color:#222;font-family:Arial,sans-serif"><div style="max-width:640px;margin:auto;padding:24px"><h1 style="color:#6B1836">${copy.brand} — ${title}</h1><p>${copy.hello}</p><h2>${escape(name)}</h2><p>${copy.text}</p><p><strong>${copy.reminder}</strong></p><p>${escape(contactEmail)}</p></div></body></html>`;
    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
    const attachments = [{ filename: `${kind === "character" ? "Fiche" : "Faction"}_${name.replace(/[^a-zA-Z0-9-_]/g, "_")}_${language}.pdf`, content: pdfBase64 }];
    const send = async (to: string, subject: string, content: string) => {
      try {
        const result = await resend.emails.send({ from: "Barok GN <noreply@barok-steampunk.be>", to: [to], subject, html: content, attachments });
        if (result.error || !result.data?.id) {
          console.error("Sheet email rejected", result.error?.name || "missing_message_id");
          return null;
        }
        return result.data.id;
      } catch {
        console.error("Sheet email request failed");
        return null;
      }
    };
    // Sequential sends stay below the provider's per-second rate limit.
    const adminId = await send(ADMIN_EMAIL, `${copy.admin} — ${title} — ${name}`, html);
    await new Promise((resolve) => setTimeout(resolve, 600));
    const userId = await send(contactEmail, `${title} — ${name} (${copy.brand})`, html);
    let fallbackId: string | null = null;
    if (!userId) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      fallbackId = await send(ADMIN_EMAIL, `${copy.fallback} — ${contactEmail} — ${name}`, `<p>${copy.failure}</p>${html}`);
    }
    const success = Boolean(adminId && userId);
    return json({ success, adminEmail: { sent: Boolean(adminId), id: adminId }, userEmail: { sent: Boolean(userId), id: userId }, fallbackSent: Boolean(fallbackId) }, success ? 200 : 502);
  } catch {
    return json({ error: "Unable to process sheet email" }, 400);
  }
}