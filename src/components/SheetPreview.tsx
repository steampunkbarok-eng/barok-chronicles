import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, Eye, Loader2 } from "lucide-react";
import { useTri } from "@/i18n/tri";
import { fitSheetForPrint } from "@/utils/characterSheetPdf";

type PreviewRequest = { html: string; action: string };

/** Resolve only after the user explicitly approves the displayed document. */
export function useSheetPreview() {
  const { L } = useTri();
  const [request, setRequest] = useState<PreviewRequest | null>(null);
  const [ready, setReady] = useState(false);
  const resolve = useRef<((approved: boolean) => void) | null>(null);
  useEffect(() => () => { resolve.current?.(false); }, []);
  const finish = (approved: boolean) => {
    resolve.current?.(approved);
    resolve.current = null;
    setRequest(null);
  };
  const preview = (html: string, action: string) => new Promise<boolean>((done) => {
    resolve.current?.(false);
    resolve.current = done;
    setReady(false);
    setRequest({ html, action });
  });
  const previewDialog = (
    <Dialog open={Boolean(request)} onOpenChange={(open) => { if (!open) finish(false); }}>
      <DialogContent aria-describedby={undefined} className="max-w-5xl w-[calc(100%-1rem)] h-[90dvh] p-3 sm:p-5 flex flex-col gap-3">
        <DialogHeader className="pr-8"><DialogTitle className="flex items-center gap-2"><Eye className="h-5 w-5" />{L("Aperçu de la fiche", "Sheet preview", "Voorbeeld van het blad")}</DialogTitle></DialogHeader>
        <div className="flex-1 min-h-0 overflow-auto border border-border bg-muted">
          {request && <iframe title={L("Fiche avant confirmation", "Sheet before confirmation", "Blad vóór bevestiging")} sandbox="allow-same-origin" srcDoc={request.html} className="w-full h-full border-0" onLoad={async (event) => {
            const doc = event.currentTarget.contentDocument;
            if (!doc) return;
            await doc.fonts.ready;
            fitSheetForPrint(doc);
            const style = doc.createElement("style");
            style.textContent = "html, body { background:#fff; } body { margin:12px auto; } .page { border-bottom:1px solid #888; margin-bottom:20px; }";
            doc.head.appendChild(style);
            const availableWidth = doc.documentElement.clientWidth - 24;
            if (availableWidth < 190 * 96 / 25.4) {
              const ratio = availableWidth / (190 * 96 / 25.4);
              doc.body.style.setProperty("zoom", String(ratio));
            }
            setReady(true);
          }} />}
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => finish(false)}>{L("Retour", "Back", "Terug")}</Button>
          <Button disabled={!ready} onClick={() => finish(true)} className="gap-2">{ready ? <Check className="h-4 w-4" /> : <Loader2 className="h-4 w-4 animate-spin" />}{request?.action}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
  return { preview, previewDialog };
}