type ProductCaptionProps = {
  name: string;
  price: string;
  category: string;
};

export function ProductCaption({ name, price, category }: ProductCaptionProps) {
  return (
    <figcaption className="productCaption">
      <div className="productCaptionDetails">
        <p className="productCategory">{category}</p>
        <h2 className="productName">{name}</h2>
      </div>
      <p className="productPrice" aria-label={`Prix : ${price}`}>
        {price}
      </p>
    </figcaption>
  );
}
