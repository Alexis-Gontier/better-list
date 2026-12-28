import { expect, type Page, test } from "@playwright/test";

import { routes } from "@/config/routes";

import { accounts } from "./support/accounts";

/**
 * L'attente se voit (D83) : tant que le serveur travaille sur un filtre, les résultats en place sont
 * atténués, puis reviennent à pleine opacité.
 *
 * La requête de navigation est retenue par le test : contre une base locale elle répond trop vite
 * pour qu'on observe l'attente. Rien n'est écrit en base.
 */
test.use({ storageState: accounts.member.storageState });

const opacity = (page: Page) =>
  page
    .locator("[data-results]")
    .evaluate((zone) => Number(getComputedStyle(zone).opacity));

/** Retient les navigations internes jusqu'à l'appel de la fonction rendue. */
async function holdNavigations(page: Page) {
  let release = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(
    (url) => url.searchParams.has("_rsc"),
    async (route) => {
      await gate;
      await route.continue();
    },
  );
  return release;
}

test("un filtre atténue la bibliothèque jusqu'à la réponse", async ({
  page,
}) => {
  await page.goto(routes.library);
  await expect(
    page.getByPlaceholder("Un titre que je suis déjà…"),
  ).toBeVisible();

  const release = await holdNavigations(page);
  await page.getByPlaceholder("Un titre que je suis déjà…").fill("introuvable");

  await expect.poll(() => opacity(page)).toBeLessThan(0.6);
  release();
  await expect.poll(() => opacity(page)).toBe(1);
  await expect(page).toHaveURL(/q=introuvable/);
});

test("un lien de statut atténue la bibliothèque jusqu'à la réponse", async ({
  page,
}) => {
  await page.goto(routes.library);
  const link = page.getByRole("link", { name: /^En cours/ }).first();
  await expect(link).toBeVisible();

  const release = await holdNavigations(page);
  await link.click();

  await expect.poll(() => opacity(page)).toBeLessThan(0.6);
  release();
  await expect.poll(() => opacity(page)).toBe(1);
  await expect(page).toHaveURL(/status=/);
});
