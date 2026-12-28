import { expect, test } from "@playwright/test";

import { routes } from "@/config/routes";

import { accounts } from "./support/accounts";

test.use({ storageState: accounts.member.storageState });

/** One Piece : en cours depuis 1999, présente dans le seed, et la fiche la plus chargée du catalogue. */
const ONE_PIECE = 21;

/** Une autre fiche : les deux tests écrivent en parallèle avec le même compte. */
const FRIEREN = 154587;

test("un statut refusé par le serveur revient à sa valeur @anilist", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "écrit en base avec le seul compte membre : un viewport suffit",
  );

  await page.goto(routes.media(FRIEREN));
  await page.getByRole("button", { name: "Ajouter à ma bibliothèque" }).click();
  const status = page.getByRole("combobox", { name: "Statut de suivi" });
  await expect(status).toHaveText("Prévu");

  // La coupure ne vise que l'écriture : les Server Actions partent en POST sur l'adresse courante.
  await page.route(`**${routes.media(FRIEREN)}`, (route) =>
    route.request().method() === "POST" ? route.abort() : route.continue(),
  );
  await status.click();
  await page.getByRole("option", { name: "Abandonné" }).click();

  await expect(page.getByText(/n'a pas abouti/)).toBeVisible();
  await expect(status).toHaveText("Prévu");
});

test("ajouter One Piece à sa bibliothèque, puis l'en retirer @anilist", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "desktop",
    "écrit en base avec le seul compte membre : un viewport suffit",
  );

  await page.goto(routes.media(ONE_PIECE));
  await page
    .getByRole("button", { name: /^Ajouter ONE PIECE à ma bibliothèque$/i })
    .first()
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Ajouter", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeHidden();

  await page.goto(routes.library);
  await expect(page.getByRole("link", { name: /ONE PIECE/i })).not.toHaveCount(
    0,
  );

  await page.goto(routes.media(ONE_PIECE));
  await page
    .getByRole("button", { name: /^Modifier le suivi de ONE PIECE$/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: "Retirer de ma bibliothèque" })
    .click();
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Retirer", exact: true })
    .click();
  await expect(page.getByRole("alertdialog")).toBeHidden();

  await page.goto(routes.library);
  await expect(page.getByRole("link", { name: /ONE PIECE/i })).toHaveCount(0);
});
