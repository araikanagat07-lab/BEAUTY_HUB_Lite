import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMaster, money, TIMES } from "../data";
import { bookingStore } from "../BookingStore";

export default function MasterPage() {
  const master = getMaster(useParams().id);
  const navigate = useNavigate();
  const [service, setService] = useState(master?.services[0]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("");

  if (!master) return <h1>Мастер не найден</h1>;

  function next() {
    navigate("/checkout", {
      state: {
        masterId: master.id, masterName: master.name, category: master.category,
        serviceName: service.name, price: service.price, date, time,
      },
    });
  }

  return (
    <div className="panel profile">
      <img src={master.image} alt={master.name} />
      <div>
        <h1>{master.name}</h1>
        <p className="muted">{master.category} · ★ {master.rating.toFixed(1)} · {master.reviews} отзывов</p>

        <h3>1. Услуга</h3>
        {master.services.map((s) => (
          <label className="option" key={s.name}>
            <input type="radio" checked={service.name === s.name} onChange={() => setService(s)} />
            {s.name} <b>{money(s.price)}</b>
          </label>
        ))}

        <h3>2. Дата и время</h3>
        <input type="date" value={date} min={new Date().toISOString().slice(0, 10)}
          onChange={(e) => { setDate(e.target.value); setTime(""); }} />
        <div className="times">
          {TIMES.map((t) => {
            const busy = bookingStore.isBusy(master.id, date, t);
            return (
              <button key={t} disabled={busy} className={t === time ? "active" : ""} onClick={() => setTime(t)}>
                {t}
              </button>
            );
          })}
        </div>

        <button className="btn" disabled={!time} onClick={next}>Дальше</button>
      </div>
    </div>
  );
}
