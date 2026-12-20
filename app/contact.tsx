import Image from "next/image";
import { profile } from "./profile";

export function Contact() {
  const { email, phone, instagram, facebook, name } = profile;
  const profileUrl =
    facebook && /^https:\/\/(www\.)?facebook\.com\//i.test(facebook) ? facebook : null;
  return (
    <section id="contact" className="wrap contact" aria-labelledby="contact-heading">
      <div className="closing relative">
        <Image
          src={profile.closing}
          alt={profile.closingAlt}
          className="object-cover"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1150px) 55vw, 570px"
          quality={85}
        />
      </div>
      <div className="contact-details">
        <h2 id="contact-heading">Contact</h2>
        <address className="contact-links">
          <a href={`mailto:${email}`}>
            <span>Email</span>
            {email}
          </a>
          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
              <span>Phone</span>
              {phone}
            </a>
          )}
          {instagram && (
            <a href={`https://www.instagram.com/${encodeURIComponent(instagram)}/`}>
              <span>Instagram</span>@{instagram}
            </a>
          )}
          <a
            href={
              profileUrl ??
              `https://www.facebook.com/search/people/?q=${encodeURIComponent(name)}`
            }
          >
            <span>Facebook</span>
            {!profileUrl && <span className="sr-only">Search for </span>}
            {name}
          </a>
        </address>
      </div>
    </section>
  );
}
