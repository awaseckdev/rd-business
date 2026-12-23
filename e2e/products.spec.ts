import { expect, test } from "@playwright/test";

test("la page produits affiche huit produits avec leurs légendes", async ({
  page,
}) => {
  await page.goto("/produits");

  const products = page.getByRole("list", { name: "Produits RD Business" });
  const rows = products.getByRole("list", { name: /Rangée \d+ de produits/ });

  await expect(rows).toHaveCount(4);
  for (const row of await rows.all()) {
    await expect(row.getByRole("listitem")).toHaveCount(2);
  }

  await expect(products.getByRole("img")).toHaveCount(8);
  await expect(products.getByText("Sac cabas Ébène")).toBeVisible();
  await expect(products.getByText("59,00 €")).toBeVisible();
  await expect(products.getByText("Boucles d’oreilles Soléa")).toBeVisible();
  await expect(products.getByText("29,00 €")).toBeVisible();
  await expect(products.getByText("Foulard Aube")).toBeVisible();
  await expect(products.getByText("Bougie Ambre")).toBeVisible();
  await expect(products.getByText("Pochette Sienna")).toBeVisible();
  await expect(products.getByText("Bracelet Ola")).toBeVisible();
  await expect(products.getByText("Carnet Atelier")).toBeVisible();
  await expect(products.getByText("Vase Ligne")).toBeVisible();
});

test("chaque rangée défile horizontalement sur mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/produits");

  const rows = page
    .getByRole("list", { name: "Produits RD Business" })
    .getByRole("list", { name: /Rangée \d+ de produits/ });
  await expect(rows).toHaveCount(4);

  for (const row of await rows.all()) {
    const dimensions = await row.evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));

    expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
    await row.evaluate((element) => {
      element.scrollLeft = element.scrollWidth;
    });
    await expect
      .poll(() => row.evaluate((element) => element.scrollLeft))
      .toBeGreaterThan(0);
  }
});

test("le survol agrandit l’image du produit", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/produits");

  const card = page.getByRole("listitem").nth(1);
  const image = card.getByRole("img");
  await card.hover();

  await expect
    .poll(() => image.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe("none");
});

test("les images gardent leur cadrage complet dans les cartes", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/produits");

  const images = page.getByRole("list", { name: "Produits RD Business" }).getByRole("img");
  await expect(images).toHaveCount(8);

  for (const image of await images.all()) {
    await expect
      .poll(() => image.evaluate((element) => getComputedStyle(element).objectFit))
      .toBe("contain");
  }
});

test("la grille desktop affiche deux produits par rangée", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/produits");

  const list = page.getByRole("list", { name: "Produits RD Business" });
  const rows = list.getByRole("list", { name: /Rangée \d+ de produits/ });
  await expect(rows).toHaveCount(4);

  for (const row of await rows.all()) {
    const cards = row.getByRole("listitem");
    await expect(cards).toHaveCount(2);
    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();

    if (first === null || second === null) {
      throw new Error("Les cartes de la rangée ne sont pas rendues.");
    }
    expect(second.x).toBeGreaterThan(first.x);
  }
});
