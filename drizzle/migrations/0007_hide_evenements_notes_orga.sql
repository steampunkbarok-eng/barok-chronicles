REVOKE SELECT ON public.evenements FROM anon, authenticated;
GRANT SELECT (id, nom, nom_en, nom_nl, date_debut, date_fin, lieu, description, description_en, description_nl, xp_attribuee, compte_rendu, statut, created_at, updated_at) ON public.evenements TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.evenements_notes_orga()
RETURNS TABLE(id uuid, notes_orga text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT e.id, e.notes_orga FROM public.evenements e WHERE public.is_orga(auth.uid());
$$;
REVOKE EXECUTE ON FUNCTION public.evenements_notes_orga() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.evenements_notes_orga() TO authenticated;