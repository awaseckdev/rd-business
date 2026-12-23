import Link from "next/link";

export default function Home() {
  return (
    <main className="welcome">
      <p className="welcome__eyebrow">Votre boutique</p>
      <h1>RD Business</h1>
      <p className="welcome__message">Bienvenue dans notre univers.</p>
      <Link className="welcome__link" href="/produits">
        Découvrir les produits
      </Link>
    </main>
  );
}
