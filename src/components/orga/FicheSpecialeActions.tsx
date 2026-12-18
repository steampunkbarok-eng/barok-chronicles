import { Eye, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSheetPreview } from "@/components/SheetPreview";
import { useTri } from "@/i18n/tri";
import { type FicheSpecialeData, traducteur, versFicheImprimable } from "@/lib/ficheSpeciale";
import { generateCharacterSheetHTML } from "@/utils/characterSheetHTML";
import { downloadSheetPdf, printSheet } from "@/utils/characterSheetPdf";

/** Même HTML pour l'aperçu, l'impression et le PDF, dans la langue de la fiche. */
export const htmlFicheSpeciale = (fiche: FicheSpecialeData, contact = "") =>
  generateCharacterSheetHTML(versFicheImprimable(fiche, contact), fiche.langue, traducteur(fiche.langue));

export const FicheSpecialeActions = ({ fiche, contact = "", compact = false }: { fiche: FicheSpecialeData; contact?: string; compact?: boolean }) => {
  const { L } = useTri();
  const { preview, previewDialog } = useSheetPreview();
  const taille = compact ? "sm" : "default";
  const telecharger = async () => {
    const html = htmlFicheSpeciale(fiche, contact);
    if (!await preview(html, L("Télécharger PDF", "Download PDF", "PDF downloaden"))) return;
    try {
      const nom = (fiche.nomTI || fiche.nomTO || "fiche").replace(/[^\p{L}\p{N}_-]+/gu, "_");
      await downloadSheetPdf(html, `Fiche_speciale_${nom}_${fiche.langue}.pdf`);
    } catch { toast.error(L("Le PDF n'a pas pu être généré. Réessayez.", "The PDF could not be generated. Please retry.", "De PDF kon niet worden gemaakt. Probeer opnieuw.")); }
  };
  const imprimer = () => {
    try { printSheet(htmlFicheSpeciale(fiche, contact)); }
    catch { toast.error(L("Autorisez l'ouverture de la fenêtre d'impression.", "Allow the print window to open.", "Sta toe dat het afdrukvenster wordt geopend.")); }
  };
  return (
    <>
      {previewDialog}
      <Button type="button" variant="outline" size={taille} className="gap-2" onClick={telecharger}><Eye className="h-4 w-4" />{L("Aperçu et PDF", "Preview and PDF", "Voorbeeld en PDF")}</Button>
      <Button type="button" variant="outline" size={taille} className="gap-2" onClick={imprimer}><Printer className="h-4 w-4" />{L("Imprimer", "Print", "Afdrukken")}</Button>
    </>
  );
};
