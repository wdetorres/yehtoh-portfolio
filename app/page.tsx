import Image from "next/image";
import { clients } from "../content/clients.json";
import { Contact } from "./contact";
import { Gallery } from "./gallery";
import { profile } from "./profile";
import { Signature } from "./signature";
import { loadStills } from "./stills";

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
          aria-label={`${profile.name}, Yehtoh home`}
        >
          <Image
            alt=""
            width={34}
            height={34}
            src={profile.avatar}
            unoptimized
            loading="eager"
          />
          <span>{profile.name}</span>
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
          {clients.map(({ logo, name }) => (
            <li key={logo} className="relative">
              <Image src={logo} alt={name} className="object-contain" fill unoptimized />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const portrait = {
  src: profile.portrait,
  className: "object-cover",
  fill: true,
  sizes: "(max-width: 640px) 160vw, (max-width: 1440px) 100vw, 1440px",
  quality: 85,
};

export default async function Home() {
  const stills = await loadStills();
  return (
    <>
      <Header />
      <main id="main">
        <div className="opening relative">
          <div className="portrait-backdrop">
            <Image {...portrait} alt="" loading="eager" />
          </div>
          <div className="portrait-window">
            <Image {...portrait} alt={profile.portraitAlt} preload />
          </div>
          <Signature />
        </div>
        <div className="wrap">
          <p className="intro">{profile.bio}</p>
          <Gallery stills={stills} />
        </div>
        <Clients />
        <Contact />
      </main>
    </>
  );
}
