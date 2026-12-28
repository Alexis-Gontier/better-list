import { Suspense, ViewTransition } from "react";

/**
 * Un `<Suspense>` dont le squelette s'efface pendant que le contenu arrive en fondu (D82).
 *
 * `default="none"` est l'invariant : sans lui, chaque navigation et chaque revalidation refondrait
 * la zone entière. À réserver à la zone principale d'un écran : React enchaîne les transitions, donc
 * plusieurs zones indépendantes clignoteraient l'une après l'autre.
 */
export function SuspenseReveal({
  fallback,
  children,
}: {
  fallback: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <ViewTransition default="none" exit="reveal-out">
          {fallback}
        </ViewTransition>
      }
    >
      <ViewTransition default="none" enter="reveal-in">
        {children}
      </ViewTransition>
    </Suspense>
  );
}
