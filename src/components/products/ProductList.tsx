import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductList() {
  return (
    <ul className="productList" aria-label="Produits RD Business">
      {Array.from({ length: Math.ceil(products.length / 2) }, (_, rowIndex) => (
        <li className="productRow" key={`product-row-${rowIndex + 1}`}>
          <ul
            className="productRowItems"
            aria-label={`Rangée ${rowIndex + 1} de produits`}
          >
            {products
              .slice(rowIndex * 2, rowIndex * 2 + 2)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
