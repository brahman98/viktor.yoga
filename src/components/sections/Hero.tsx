import heroImage from "../../assets/hero.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__kicker">
          ЙОГ С КАВКАЗА
        </p>

        <h1 className="hero__title">
          BRAHMAN
        </h1>

        <p className="hero__subtitle">
         блогер • спортсмен • музыкант
        </p>
      </div>

      <div className="hero__image">
        <img src={heroImage} alt="Viktor Yoga" />
      </div>
    </section>
  );
}
