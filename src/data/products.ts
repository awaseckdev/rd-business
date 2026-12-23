export type Product = {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: "sac-cabas-ebene",
    name: "Sac cabas Ébène",
    price: "59,00 €",
    category: "Maroquinerie",
    image: "/products/sac-cabas.svg",
    imageAlt: "Sac cabas brun aux anses arrondies",
  },
  {
    id: "boucles-solea",
    name: "Boucles d’oreilles Soléa",
    price: "29,00 €",
    category: "Bijoux",
    image: "/products/boucles-solea.svg",
    imageAlt: "Paire de boucles d’oreilles dorées en forme de soleil",
  },
  {
    id: "foulard-aube",
    name: "Foulard Aube",
    price: "35,00 €",
    category: "Accessoires",
    image: "/products/foulard-aube.svg",
    imageAlt: "Foulard en soie aux motifs rose et terracotta",
  },
  {
    id: "bougie-ambre",
    name: "Bougie Ambre",
    price: "24,00 €",
    category: "Maison",
    image: "/products/bougie-ambre.svg",
    imageAlt: "Bougie parfumée couleur ambre dans un pot en verre",
  },
  {
    id: "pochette-sienna",
    name: "Pochette Sienna",
    price: "32,00 €",
    category: "Maroquinerie",
    image: "/products/pochette-sienna.svg",
    imageAlt: "Petite pochette en cuir couleur terracotta",
  },
  {
    id: "bracelet-ola",
    name: "Bracelet Ola",
    price: "27,00 €",
    category: "Bijoux",
    image: "/products/bracelet-ola.svg",
    imageAlt: "Bracelet doré avec un pendentif rond",
  },
  {
    id: "carnet-atelier",
    name: "Carnet Atelier",
    price: "18,00 €",
    category: "Papeterie",
    image: "/products/carnet-atelier.svg",
    imageAlt: "Carnet de notes relié en toile beige",
  },
  {
    id: "vase-ligne",
    name: "Vase Ligne",
    price: "42,00 €",
    category: "Maison",
    image: "/products/vase-ligne.svg",
    imageAlt: "Vase en céramique crème aux lignes sculptées",
  },
];
