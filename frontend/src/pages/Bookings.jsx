import { useState } from "react";
import { getUser } from "../api";
import { formatDate, money } from "../data";
import { bookingStore } from "../BookingStore";
import { bookingService } from "../BookingService";
import { getNotifications } from "../patterns/BookingEvents";
import { getState } from "../patterns/BookingState";

const ACTIONS = {
  client: [["cancel", "Отменить"]],
  master: [["confirm", "Подтвердить"], ["complete", "Завершить"], ["cancel", "Отклонить"]],
};

export default function Bookings() {
  const [role, setRole] = useState(getUser()?.role ?? "client");
  const [, refresh] = useState(0);
  const bookings = bookingStore.getAll().reverse();

  function act(id, action) {
    bookingService.changeStatus(id, action);
    refresh((n) => n + 1);
  }

  return (
    <>
      <h1>Мои записи</h1>
      <div className="tabs">
        <button className={role === "client" ? "active" : ""} onClick={() => setRole("client")}>Я клиент</button>
        <button className={role === "master" ? "active" : ""} onClick={() => setRole("master")}>Я мастер</button>
      </div>

      <div className="columns">
        <div>
          {bookings.length === 0 && <p className="panel">Записей пока нет.</p>}
          {bookings.map((b) => {
            const state = getState(b.status);
            return (
              <div className="panel booking" key={b.id}>
                <div>
                  <h3>{b.title}</h3>
                  <p className="muted">{b.masterName} · {formatDate(b.date)}, {b.time} · клиент: {b.clientName}</p>
                  <p>{money(b.total)} <span className={`status ${b.status}`}>{state.label}</span></p>
                </div>
                <div className="actions">
                  {ACTIONS[role]
                    .filter(([action]) => state[action]() !== null)
                    .map(([action, label]) => (
                      <button key={action} className="btn small" onClick={() => act(b.id, action)}>{label}</button>
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="panel">
          <h3>Уведомления</h3>
          {getNotifications(role).map((n, i) => (
            <p className="note" key={i}>{n.text}<br /><small className="muted">{n.time}</small></p>
          ))}
        </div>
      </div>
    </>
  );
}
