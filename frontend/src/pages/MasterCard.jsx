import { Link } from "react-router-dom";
import { money } from "../data";

export default function MasterCard({ master }) {
  return (
    <Link to={`/masters/${master.id}`} className="card master-card">
      <img src={master.image} alt={master.name} />
      <h3>{master.name}</h3>
      <p className="muted">{master.category} · ★ {master.rating.toFixed(1)} ({master.reviews})</p>
      <p className="price">от {money(master.price)}</p>
    </Link>
  );
}
