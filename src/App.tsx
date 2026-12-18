import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Home from "./pages/Home";
import Guide from "./pages/Guide";
import Factions from "./pages/Factions";
import Personnages from "./pages/Personnages";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import Orga from "./pages/Orga";
import MesPersonnages from "./pages/MesPersonnages";
import MesFactions from "./pages/MesFactions";
import Evenements from "./pages/Evenements";
import NotFound from "./pages/NotFound";
import VerificationDroits from "./pages/VerificationDroits";
import ParcoursTest from "./pages/ParcoursTest";
import FichesSpeciales from "./pages/FichesSpeciales";
import FicheSpecialeEditeur from "./pages/FicheSpecialeEditeur";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/factions" element={<Factions />} />
            <Route path="/personnages" element={<Personnages />} />
            <Route path="/personnages/:id" element={<Personnages />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/mes-personnages" element={<MesPersonnages />} />
            <Route path="/mes-factions" element={<MesFactions />} />
            <Route path="/evenements" element={<Evenements />} />
            <Route path="/orga" element={<Orga />} />
            <Route path="/orga/fiches-speciales" element={<FichesSpeciales />} />
            <Route path="/orga/fiches-speciales/:id" element={<FicheSpecialeEditeur />} />
            <Route path="/parcours-test" element={<ParcoursTest />} />
            <Route path="/verification-droits" element={<VerificationDroits />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
