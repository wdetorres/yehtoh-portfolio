import Image from "next/image";
import { Contact } from "./contact";
import { Gallery } from "./gallery";
import { Signature } from "./signature";

const clients = [
  ["sm-store", "The SM Store"],
  ["sugar-kids", "Sugar Kids"],
  ["sprint", "Sprint"],
  ["salvatore-mann", "Salvatore Mann"],
  ["milanos", "Milanos"],
  ["travel-basic", "Travel Basic"],
  ["tough-kids", "Tough Kids"],
  ["parisian", "Parisian"],
  ["grab", "Grab"],
] as const;

function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav className="wrap flex items-center justify-between" aria-label="Main">
        <a
          className="brand flex items-center"
          href="#top"
          aria-label="Vincent Ivan Resare, Yehtoh home"
        >
          <Image
            alt=""
            width={34}
            height={34}
            src="/images/yehtoh.webp"
            unoptimized
            loading="eager"
          />
          <span>Vincent Ivan Resare</span>
        </a>
        <div className="nav-links flex items-center">
          <a href="#works">Works</a>
          <a href="#clients">Clients</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}

function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading">
      <h2 className="wrap" id="clients-heading">
        Clients
      </h2>
      <div className="client-band">
        <ul className="wrap logos">
          {clients.map(([slug, name]) => (
            <li key={slug} className="relative">
              <Image
                src={`/clients/${slug}.webp`}
                alt={name}
                className="object-contain"
                fill
                unoptimized
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const portrait = {
  src: "/images/vincent.webp",
  className: "object-cover",
  fill: true,
  sizes: "(max-width: 640px) 160vw, (max-width: 1440px) 100vw, 1440px",
  quality: 85,
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="opening relative">
          <div className="portrait-backdrop">
            <Image {...portrait} alt="" loading="eager" />
          </div>
          <div className="portrait-window">
            <Image {...portrait} alt="Vincent smiling on a palm-lined city street" preload />
          </div>
          <Signature />
        </div>
        <div className="wrap">
          <p className="intro">
            For the past four years, I’ve helped clients turn raw footage and scattered ideas
            into stories. From the first cut to the final color, I want you to feel something
            when you watch.
          </p>
          <Gallery />
        </div>
        <Clients />
        <Contact />
      </main>
    </>
  );
}
