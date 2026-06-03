import heroImage from "../../assets/hero.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__kicker">
          BRAHMAN • ЙОГ С КАВКАЗА
        </p>

        <h1 className="hero__title">
          viktor.yoga
        </h1>

        <p className="hero__subtitle">
          спортсмен • музыкант • программист
        </p>
      </div>

      <div className="hero__image">
        <img src={heroImage} alt="Viktor Yoga" />
      </div>
    </section>
  );
}
