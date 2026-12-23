import type { Product } from "@/data/products";
import { ProductCaption } from "./ProductCaption";
import { ProductImage } from "./ProductImage";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="productCard">
      <figure className="productFigure">
        <ProductImage src={product.image} alt={product.imageAlt} />
        <ProductCaption
          name={product.name}
          price={product.price}
          category={product.category}
        />
      </figure>
    </li>
  );
}
