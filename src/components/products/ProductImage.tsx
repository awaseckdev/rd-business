import Image from "next/image";

type ProductImageProps = {
  src: string;
  alt: string;
};

export function ProductImage({ src, alt }: ProductImageProps) {
  return (
    <div className="productImageFrame">
      <Image
        className="productImage"
        src={src}
        alt={alt}
        width={720}
        height={840}
        sizes="(max-width: 640px) 82vw, (max-width: 960px) 44vw, 520px"
      />
      <span className="productImageTag" aria-hidden="true">
        RD sélection
      </span>
    </div>
  );
}
