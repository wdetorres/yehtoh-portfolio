import Image from "next/image";
import { Contact } from "./contact";
import { Gallery } from "./gallery";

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
      <nav className="navigation" aria-label="Main">
        <a className="brand flex items-center" href="#top" aria-label="Yehtoh home">
          <Image
            alt=""
            width={56}
            height={56}
            src="/images/yehtoh.webp"
            unoptimized
            loading="eager"
          />
          Yehtoh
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
      <h2 id="clients-heading">Clients</h2>
      <p className="clients-copy">
        I’ve had the opportunity to work with a variety of brands, and I’m proud of every
        collaboration.
      </p>
      <div className="bg-black">
        <ul className="logos">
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

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="opening relative">
          <Image
            src="/images/vincent.webp"
            alt="Vincent smiling on a palm-lined city street"
            className="object-cover"
            fill
            sizes="(max-width: 680px) 160vw, 100vw"
            quality={85}
            preload
          />
        </div>
        <div className="intro text-center">
          <h1>
            I’m <strong>Vincent Ivan Resare</strong>, a&nbsp;video editor and colorist also
            known as <strong>Yehtoh</strong>.
          </h1>
          <p>
            For the past four years, I’ve helped clients turn raw footage and scattered ideas
            into stories. From the first cut to the final color, I want you to feel something
            when you watch.
          </p>
        </div>
        <section id="works" aria-labelledby="works-heading">
          <h2 id="works-heading">Works</h2>
          <Gallery />
        </section>
        <Clients />
        <Contact />
        <div className="closing relative">
          <Image
            src="/images/city.webp"
            alt="Vincent facing the skyline from an empty intersection"
            className="object-cover"
            fill
            sizes="(max-width: 680px) 160vw, 100vw"
            quality={85}
          />
        </div>
      </main>
    </>
  );
}
