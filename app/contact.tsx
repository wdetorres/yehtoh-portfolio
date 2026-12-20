export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact</h2>
      <address className="contact-links">
        <a href="https://www.instagram.com/yehtoh_/">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <defs>
              <radialGradient id="instagram" cx=".2" cy="1" r="1.1">
                <stop stopColor="#ffdf7c" />
                <stop offset=".28" stopColor="#ff823e" />
                <stop offset=".55" stopColor="#e02973" />
                <stop offset=".8" stopColor="#b12ba3" />
                <stop offset="1" stopColor="#515bd4" />
              </radialGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="url(#instagram)" />
            <g fill="none" stroke="white" strokeWidth="2.2">
              <rect x="5.6" y="5.6" width="20.8" height="20.8" rx="6" />
              <circle cx="16" cy="16" r="5.3" />
            </g>
            <circle cx="22.3" cy="9.8" r="1.45" fill="white" />
          </svg>
          <span className="sr-only">Instagram </span>yehtoh_
        </a>
        <a href="tel:+639611051822">
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
            <path d="M7 2H4a2 2 0 0 0-2 2c0 14 12 26 26 26a2 2 0 0 0 2-2v-5a2 2 0 0 0-1.6-2l-6.2-1.4a2 2 0 0 0-2 .7l-2 2.5A23 23 0 0 1 9.2 14l2.5-2a2 2 0 0 0 .7-2L11 3.6A2 2 0 0 0 9 2Z" />
          </svg>
          <span className="sr-only">Call </span>+63 961 105 1822
        </a>
        <a href="https://www.facebook.com/search/people/?q=Vincent%20Ivan%20Resare">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="#0866ff" />
            <path
              fill="#fff"
              d="M18.5 32V20.5h3.8l.7-4.6h-4.5V13c0-1.4.7-2.5 2.7-2.5h2V6.4a22 22 0 0 0-3.6-.3c-3.8 0-6.2 2.3-6.2 6.5v3.3H9.3v4.6h4.1V32Z"
            />
          </svg>
          <span className="sr-only">Search Facebook for </span>Vincent Ivan Resare
        </a>
        <a href="mailto:vincentivanresare@gmail.com">
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
            <circle cx="16" cy="16" r="16" />
            <rect x="6.5" y="10" width="19" height="13" rx="1.5" fill="#242424" />
            <path d="m6 11 10 6 10-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span className="sr-only">Email </span>vincentivanresare@gmail.com
        </a>
      </address>
    </section>
  );
}
