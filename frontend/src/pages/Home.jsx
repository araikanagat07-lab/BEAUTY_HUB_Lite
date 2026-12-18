import { Link } from "react-router-dom";
import { CATEGORIES, MASTERS, money } from "../data";
import { recommend } from "../patterns/RecommendStrategy";
import MasterCard from "./MasterCard";

export default function Home() {
  const top = recommend(MASTERS, "rating", 3);

  return (
    <>
      <section className="hero">
        <h1>ТВОЯ КРАСОТА —<br />В ТВОИХ РУКАХ</h1>
        <p>Найди своего beauty-мастера и запишись онлайн за пару минут.</p>
        <Link to="/masters" className="btn">Найти мастера</Link>
      </section>

      <h2>Популярные услуги</h2>
      <div className="grid">
        {CATEGORIES.map((c) => (
          <Link to={`/masters?category=${c.name}`} className="card" key={c.name}>
            <img src={c.image} alt={c.name} />
            <h3>{c.name}</h3>
            <p className="muted">от {money(c.price)}</p>
          </Link>
        ))}
      </div>

      <h2>Рекомендуем</h2>
      <div className="grid">
        {top.map((m) => <MasterCard master={m} key={m.id} />)}
      </div>
    </>
  );
}
