import { formatDate } from "../data";

const NOTES_KEY = "bh_notifications";

export function getNotifications(audience) {
  const all = JSON.parse(localStorage.getItem(NOTES_KEY) ?? "[]");
  return all.filter((n) => n.audience === audience);
}

function saveNotification(audience, text) {
  const all = JSON.parse(localStorage.getItem(NOTES_KEY) ?? "[]");
  all.unshift({ audience, text, time: new Date().toLocaleString("ru-RU") });
  localStorage.setItem(NOTES_KEY, JSON.stringify(all));
}

class EventBus {
  #observers = [];

  subscribe(observer) { this.#observers.push(observer); }

  notify(event, booking) {
    for (const observer of this.#observers) {
      observer.update(event, booking);
    }
  }
}

class ClientNotifier {
  update(event, b) {
    const texts = {
      pending: `Заявка к мастеру ${b.masterName} отправлена, ждём подтверждения.`,
      confirmed: `Мастер ${b.masterName} подтвердил(а) запись на ${formatDate(b.date)}, ${b.time}.`,
      completed: `Спасибо за визит к мастеру ${b.masterName}!`,
      cancelled: `Запись к мастеру ${b.masterName} отменена.`,
    };
    saveNotification("client", texts[event]);
  }
}

class MasterNotifier {
  update(event, b) {
    if (event === "pending") saveNotification("master", `Новая заявка: ${b.title}, ${formatDate(b.date)}, ${b.time}.`);
    if (event === "cancelled") saveNotification("master", `Отмена записи: ${formatDate(b.date)}, ${b.time}.`);
  }
}

class ConsoleLogger {
  update(event, b) { console.info("[BookingEvents]", event, b); }
}

export const bookingEvents = new EventBus();
bookingEvents.subscribe(new ClientNotifier());
bookingEvents.subscribe(new MasterNotifier());
bookingEvents.subscribe(new ConsoleLogger());
