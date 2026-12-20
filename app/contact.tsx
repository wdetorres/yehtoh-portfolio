import Image from "next/image";

export function Contact() {
  return (
    <section id="contact" className="wrap contact" aria-labelledby="contact-heading">
      <div className="closing relative">
        <Image
          src="/images/city.webp"
          alt="Vincent facing the skyline from an empty intersection"
          className="object-cover"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1150px) 55vw, 570px"
          quality={85}
        />
      </div>
      <div className="contact-details">
        <h2 id="contact-heading">Contact</h2>
        <address className="contact-links">
          <a href="mailto:vincentivanresare@gmail.com">
            <span>Email</span>vincentivanresare@gmail.com
          </a>
          <a href="tel:+639611051822">
            <span>Phone</span>+63 961 105 1822
          </a>
          <a href="https://www.instagram.com/yehtoh_/">
            <span>Instagram</span>@yehtoh_
          </a>
          <a href="https://www.facebook.com/search/people/?q=Vincent%20Ivan%20Resare">
            <span>Facebook</span>
            <span className="sr-only">Search for </span>Vincent Ivan Resare
          </a>
        </address>
      </div>
    </section>
  );
}
