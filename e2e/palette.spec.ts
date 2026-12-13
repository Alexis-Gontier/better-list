import { expect, test } from "@playwright/test";

import { routes } from "@/config/routes";

import { accounts } from "./support/accounts";

test.use({ storageState: accounts.member.storageState });

test("⌘K puis Entrée ouvre la recherche sur le terme tapé @anilist", async ({
  page,
}) => {
  await page.goto(routes.home);
  await page.keyboard.press("ControlOrMeta+k");

  const input = page.getByPlaceholder("Rechercher un titre…");
  await expect(input).toBeFocused();
  await input.fill("one piece");
  await page.keyboard.press("Enter");

  await expect
    .poll(() => {
      const url = new URL(page.url());
      return [url.pathname, url.searchParams.get("q")];
    })
    .toEqual([routes.search, "one piece"]);
});

/*
  cmdk sélectionne la ligne sous le pointeur au moindre mouvement : un curseur posé sur les
  résultats faisait ouvrir la fiche survolée à Entrée, au lieu de la recherche.
*/
test("Entrée ouvre la recherche même avec le pointeur sur un résultat @anilist", async ({
  page,
}) => {
  await page.goto(routes.home);
  await page.keyboard.press("ControlOrMeta+k");

  const input = page.getByPlaceholder("Rechercher un titre…");
  await input.fill("berserk");

  await expect(page.getByText("Œuvres")).toBeVisible();
  await page
    .getByRole("option")
    .filter({ hasNotText: "Rechercher" })
    .first()
    .hover();
  await page.keyboard.press("Enter");

  await expect
    .poll(() => {
      const url = new URL(page.url());
      return [url.pathname, url.searchParams.get("q")];
    })
    .toEqual([routes.search, "berserk"]);
});

test("la puce Manga filtre la palette et suit Entrée vers /search @anilist", async ({
  page,
}) => {
  await page.goto(routes.home);
  await page.keyboard.press("ControlOrMeta+k");

  await page.getByPlaceholder("Rechercher un titre…").fill("berserk");
  await page.getByRole("radio", { name: "Manga" }).click();
  await expect(page.getByText("Les mangas")).toBeVisible();
  await page.keyboard.press("Enter");

  await expect
    .poll(() => {
      const url = new URL(page.url());
      return [
        url.pathname,
        url.searchParams.get("q"),
        url.searchParams.get("type"),
      ];
    })
    .toEqual([routes.search, "berserk", "MANGA"]);
});
