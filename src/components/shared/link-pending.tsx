"use client";

import { useLinkStatus } from "next/link";

/**
 * À poser **dans** un `<Link>` qui recharge les résultats de l'écran courant (page, statut, semaine).
 *
 * Tant que la navigation court, l'attribut est là et `globals.css` atténue la zone `data-results`
 * (D83). Les barres de filtres posent le même attribut elles-mêmes, depuis `useUrlFilters`.
 */
export function LinkPending() {
  const { pending } = useLinkStatus();

  return <span data-navigating={pending || undefined} hidden />;
}
