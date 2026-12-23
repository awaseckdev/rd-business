import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { ProductList } from "./ProductList";

describe("ProductList", () => {
  it("affiche huit produits en quatre rangées de deux avec image, catégorie, nom et prix", () => {
    render(<ProductList />);

    const list = screen.getByRole("list", { name: "Produits RD Business" });
    const rows = within(list).getAllByRole("list", { name: /Rangée \d+ de produits/ });

    expect(products).toHaveLength(8);
    expect(rows).toHaveLength(4);
    for (const row of rows) {
      expect(within(row).getAllByRole("listitem")).toHaveLength(2);
    }

    const cards = rows.flatMap((row) => within(row).getAllByRole("listitem"));
    for (const [index, product] of products.entries()) {
      const card = within(cards[index]);
      expect(card.getByRole("img", { name: product.imageAlt })).toBeInTheDocument();
      expect(card.getByText(product.category)).toBeInTheDocument();
      expect(card.getByText(product.name)).toBeInTheDocument();
      expect(card.getByText(product.price)).toBeInTheDocument();
    }
  });
});
