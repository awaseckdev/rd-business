import type { Metadata } from "next";
import Link from "next/link";
import { ProductList } from "@/components/products/ProductList";
import styles from "./produits.module.css";

export const metadata: Metadata = {
  title: "Nos produits | RD Business",
  description: "Découvrez la sélection de pièces RD Business.",
};

export default function ProductsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="RD Business, accueil">
          RD<span>·</span>BUSINESS
        </Link>
        <p className={styles.headerNote}>La sélection du moment</p>
      </header>

      <section className={styles.collection} aria-labelledby="collection-title">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Pensé pour vous</p>
          <h1 className={styles.title} id="collection-title">
            Nos pièces <em>choisies.</em>
          </h1>
          <p className={styles.description}>
            De belles pièces, sélectionnées avec soin pour accompagner votre
            quotidien.
          </p>
        </div>

        <div className={styles.listHeading}>
          <span>La collection</span>
          <span>01 — 02</span>
        </div>
        <ProductList />
        <p className={styles.scrollHint}>Faites défiler pour découvrir</p>
      </section>

      <footer className={styles.footer}>
        <span>RD Business</span>
        <span>Avec soin, pour vous.</span>
      </footer>
    </main>
  );
}
