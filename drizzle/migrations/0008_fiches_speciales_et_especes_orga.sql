CREATE TABLE public.especes_speciales (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL,
  nom_en text,
  nom_nl text,
  description text,
  description_en text,
  description_nl text,
  competences_gratuites text[] NOT NULL DEFAULT '{}',
  competences_interdites text[] NOT NULL DEFAULT '{}',
  attaques jsonb NOT NULL DEFAULT '{}'::jsonb,
  resistances jsonb NOT NULL DEFAULT '{}'::jsonb,
  sensibilites jsonb NOT NULL DEFAULT '{}'::jsonb,
  pv_par_localisation integer,
  pa_naturelle integer,
  cree_par uuid DEFAULT auth.uid(),
  cree_par_email text,
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.fiches_speciales (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type_fiche text NOT NULL DEFAULT 'pnj' CHECK (type_fiche IN ('pj','ppj','pnj','monstre')),
  nom text NOT NULL DEFAULT '',
  espece text NOT NULL DEFAULT '',
  langue text NOT NULL DEFAULT 'fr' CHECK (langue IN ('fr','en','nl')),
  espece_speciale_id uuid REFERENCES public.especes_speciales(id) ON DELETE SET NULL,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  statut text NOT NULL DEFAULT 'brouillon' CHECK (statut IN ('brouillon','prete','archivee')),
  cree_par uuid DEFAULT auth.uid(),
  cree_par_email text,
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX fiches_speciales_espece_speciale_id_idx ON public.fiches_speciales (espece_speciale_id);
CREATE INDEX fiches_speciales_updated_at_idx ON public.fiches_speciales (updated_at DESC, id);
CREATE INDEX fiches_speciales_cree_par_idx ON public.fiches_speciales (cree_par);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.especes_speciales, public.fiches_speciales TO authenticated;
GRANT ALL ON public.especes_speciales, public.fiches_speciales TO service_role;

ALTER TABLE public.especes_speciales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fiches_speciales ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Orga lit les especes speciales" ON public.especes_speciales FOR SELECT TO authenticated
  USING ((select public.is_orga((select auth.uid()))));
CREATE POLICY "Orga cree les especes speciales" ON public.especes_speciales FOR INSERT TO authenticated
  WITH CHECK ((select public.is_orga((select auth.uid()))));
CREATE POLICY "Orga modifie les especes speciales" ON public.especes_speciales FOR UPDATE TO authenticated
  USING ((select public.is_orga((select auth.uid())))) WITH CHECK ((select public.is_orga((select auth.uid()))));
CREATE POLICY "Orga supprime les especes speciales" ON public.especes_speciales FOR DELETE TO authenticated
  USING ((select public.is_orga((select auth.uid()))));

CREATE POLICY "Orga lit les fiches speciales" ON public.fiches_speciales FOR SELECT TO authenticated
  USING ((select public.is_orga((select auth.uid()))));
CREATE POLICY "Orga cree les fiches speciales" ON public.fiches_speciales FOR INSERT TO authenticated
  WITH CHECK ((select public.is_orga((select auth.uid()))));
CREATE POLICY "Orga modifie les fiches speciales" ON public.fiches_speciales FOR UPDATE TO authenticated
  USING ((select public.is_orga((select auth.uid())))) WITH CHECK ((select public.is_orga((select auth.uid()))));
CREATE POLICY "Orga supprime les fiches speciales" ON public.fiches_speciales FOR DELETE TO authenticated
  USING ((select public.is_orga((select auth.uid()))));

-- L'auteur est fixé par le serveur ; le statut n'est modifiable que par l'auteur ou le compte Organisation.
CREATE OR REPLACE FUNCTION public.proteger_fiche_speciale()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF auth.uid() IS NOT NULL THEN
      NEW.cree_par := auth.uid();
      NEW.cree_par_email := lower(auth.jwt() ->> 'email');
    END IF;
    RETURN NEW;
  END IF;
  IF auth.uid() IS NOT NULL THEN
    NEW.cree_par := OLD.cree_par;
    NEW.cree_par_email := OLD.cree_par_email;
    IF TG_TABLE_NAME = 'fiches_speciales'
       AND NEW.statut IS DISTINCT FROM OLD.statut
       AND OLD.cree_par IS DISTINCT FROM auth.uid()
       AND NOT public.has_role(auth.uid(), 'admin') THEN
      RAISE EXCEPTION 'Seul l''auteur de la fiche ou le compte Organisation peut changer son statut'
        USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.proteger_fiche_speciale() FROM public, anon, authenticated;

CREATE TRIGGER proteger_fiche_speciale BEFORE INSERT OR UPDATE ON public.fiches_speciales
  FOR EACH ROW EXECUTE FUNCTION public.proteger_fiche_speciale();
CREATE TRIGGER proteger_espece_speciale BEFORE INSERT OR UPDATE ON public.especes_speciales
  FOR EACH ROW EXECUTE FUNCTION public.proteger_fiche_speciale();
CREATE TRIGGER fiches_speciales_updated_at BEFORE UPDATE ON public.fiches_speciales
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER especes_speciales_updated_at BEFORE UPDATE ON public.especes_speciales
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();