import type { ReactNode } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, ScrollText } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useOrgaAccess } from "@/hooks/useOrgaAccess";
import { useTri } from "@/i18n/tri";

/** Cadre commun des pages réservées à l'Organisation et aux Orgas suppléants. */
export const OrgaGarde = ({ titre, retour, actions, children }: { titre: string; retour: string; actions?: ReactNode; children: ReactNode }) => {
  const { L } = useTri();
  const acces = useOrgaAccess();
  if (acces.isLoading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">{L("Vérification…", "Checking…", "Controle…")}</div>;
  if (acces.isError) return <div className="min-h-screen flex items-center justify-center text-destructive">{L("Vos droits n'ont pas pu être vérifiés. Rechargez la page.", "Your rights could not be checked. Reload the page.", "Je rechten konden niet worden gecontroleerd. Herlaad de pagina.")}</div>;
  if (!acces.data?.connecte) return <Navigate to="/auth" replace />;
  if (!acces.data.estOrga) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p>{L("Cette page est réservée à l'Organisation et aux Orgas suppléants.", "This page is reserved for the Organisation and Deputy Orgas.", "Deze pagina is voorbehouden aan de Organisatie en Plaatsvervangende Orga's.")}</p>
        <Link to="/" className="underline text-primary">{L("Retour à l'accueil", "Back to home", "Terug naar start")}</Link>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-primary/20 bg-card">
        <div className="container mx-auto px-4 py-4 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Link to={retour} className="text-muted-foreground hover:text-foreground" aria-label={L("Retour", "Back", "Terug")}><ArrowLeft className="w-5 h-5" /></Link>
            <ScrollText className="w-6 h-6 text-primary" />
            <h1 className="font-serif text-2xl">{titre}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">{actions}<LanguageSwitcher /></div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-6 space-y-6">{children}</main>
    </div>
  );
};
