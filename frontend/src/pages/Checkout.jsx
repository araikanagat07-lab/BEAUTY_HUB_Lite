import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { formatDate, money } from "../data";
import { getUser } from "../api";
import { EXTRAS } from "../patterns/ServiceDecorator";
import { createService } from "../patterns/ServiceFactory";
import { bookingService } from "../BookingService";

export default function Checkout() {
  const order = useLocation().state;
  const navigate = useNavigate();
  const [extras, setExtras] = useState([]);
  const [promo, setPromo] = useState("");
  const [error, setError] = useState("");

  if (!order) return <Navigate to="/masters" />;

  const canHaveExtras = createService(order.category, order.serviceName, order.price).canHaveExtras();
  const price = bookingService.calculate({ ...order, extras, promo });

  function toggle(id) {
    setExtras(extras.includes(id) ? extras.filter((x) => x !== id) : [...extras, id]);
  }

  function confirm() {
    const user = getUser();
    const result = bookingService.book({ ...order, extras, promo, clientName: user?.full_name ?? "Гость" });
    if (result.ok) navigate("/bookings");
    else setError(result.message);
  }

  return (
    <div className="panel">
      <h1>Оформление записи</h1>
      <p>{order.masterName} · {formatDate(order.date)}, {order.time}</p>

      {canHaveExtras && (
        <>
          <h3>Дополнительно</h3>
          <div className="extras">
            {EXTRAS.map((x) => (
              <label className={`card extra ${extras.includes(x.id) ? "chosen" : ""}`} key={x.id}>
                <img src={x.image} alt={x.name} />
                <input type="checkbox" checked={extras.includes(x.id)} onChange={() => toggle(x.id)} />
                {x.name} +{money(x.price)}
              </label>
            ))}
          </div>
        </>
      )}

      <h3>Промокод</h3>
      <input placeholder="BEAUTY10, VIP20 или WELCOME2000" value={promo} onChange={(e) => setPromo(e.target.value)} />

      <div className="total">
        <p>{price.title}</p>
        <p>Сумма: {money(price.subtotal)}</p>
        <p>Скидка: −{money(price.discount)}</p>
        <h2>Итого: {money(price.total)}</h2>
      </div>

      {error && <p className="error">{error}</p>}
      <button className="btn" onClick={confirm}>Записаться</button>
    </div>
  );
}
