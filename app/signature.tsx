import { profile } from "./profile";

export function Signature() {
  return (
    <h1 className="signature">
      <span className="sr-only">Yehtoh, </span>
      <svg
        viewBox="0 0 370 170"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="initial"
          pathLength="1"
          d="M12 58C20 45 39 25 49 29C60 34 35 87 51 90C67 93 105 44 115 23C105 48 82 112 58 141C39 165 15 163 20 145C27 123 80 110 116 84"
        />
        <path
          className="letters"
          pathLength="1"
          d="M112 86C139 79 143 57 131 61C121 64 104 93 118 97C135 102 170 64 184 38C204 1 176 8 155 70L146 98C156 80 176 55 181 63C185 70 163 102 185 94C206 85 229 41 235 30C217 62 193 118 236 83C241 79 248 70 251 65C242 69 230 93 242 96C256 100 276 62 259 62C248 62 254 82 273 73C295 63 330 4 310 19C299 26 278 77 272 97C290 65 317 46 305 74C283 125 345 80 358 70"
        />
        <path className="crossbar" pathLength="1" d="M191 56Q222 47 268 45" />
        <path
          className="flourish"
          pathLength="1"
          d="M92 134C155 116 266 111 333 121C305 121 255 127 230 136"
        />
      </svg>
      <span className="role">{profile.role}</span>
    </h1>
  );
}
