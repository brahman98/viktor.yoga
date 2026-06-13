import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaVk,
} from "react-icons/fa";

export default function Socials() {
  return (
    <section className="socials">
      <div className="socials__top">
        <p className="socials__label">I'M HERE</p>

        <h2 className="socials__title">
          Не теряй
        </h2>

        <p className="socials__text">
          основной движ у меня в соц сетях
        </p>
      </div>

      <div className="socials__links">
        <a
          href="https://www.instagram.com/viktor.yoga"
          className="socials__link socials__link--instagram"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram />
        </a>

        <a
          href="https://www.tiktok.com/@viktor.yoga"
          className="socials__link socials__link--tiktok"
          target="_blank"
          rel="noreferrer"
        >
          <FaTiktok />
        </a>

        <a
          href="https://youtube.com/@viktor_yoga"
          className="socials__link socials__link--youtube"
          target="_blank"
          rel="noreferrer"
        >
          <FaYoutube />
        </a>

        <a
          href="https://vk.ru/yoga_viktor"
          className="socials__link socials__link--vk"
          target="_blank"
          rel="noreferrer"
        >
          <FaVk />
        </a>
      </div>
    </section>
  );
}