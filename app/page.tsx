import Link from "next/link";
export default function Home() {
  return (
    <main className="language-entry">
      <h1>Twese · Together · Ensemble</h1>
      <p>Hitamo ururimi · Choose a language · Choisissez une langue</p>
      <nav aria-label="Language">
        {[
          ["en", "English"],
          ["rw", "Ikinyarwanda"],
          ["fr", "Français"],
        ].map(([code, label]) => (
          <Link href={"/" + code + "/"} key={code}>
            {label} ↗
          </Link>
        ))}
      </nav>
    </main>
  );
}
