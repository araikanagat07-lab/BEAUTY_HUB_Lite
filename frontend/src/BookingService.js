import { createService } from "./patterns/ServiceFactory";
import { addExtras } from "./patterns/ServiceDecorator";
import { getDiscount } from "./patterns/DiscountStrategy";
import { bookingStore } from "./BookingStore";
import { bookingEvents } from "./patterns/BookingEvents";
import { getState } from "./patterns/BookingState";

class BookingService {
  calculate({ category, serviceName, price, extras = [], promo = "" }) {
    let service = createService(category, serviceName, price);
    if (service.canHaveExtras()) service = addExtras(service, extras);
    const subtotal = service.getPrice();
    const discount = getDiscount(promo).apply(subtotal);
    return { title: service.getName(), subtotal, discount, total: subtotal - discount };
  }

  book(order) {
    if (bookingStore.isBusy(order.masterId, order.date, order.time)) {
      return { ok: false, message: "Это время уже занято, выберите другое." };
    }
    const booking = {
      ...order,
      ...this.calculate(order),
      id: crypto.randomUUID(),
      status: "pending",
    };
    bookingStore.add(booking);
    bookingEvents.notify("pending", booking);
    return { ok: true, booking };
  }

  changeStatus(id, action) {
    const booking = bookingStore.getAll().find((b) => b.id === id);
    const next = getState(booking.status)[action]();
    if (!next) return false;
    const updated = bookingStore.update(id, { status: next.name });
    bookingEvents.notify(next.name, updated);
    return true;
  }
}

export const bookingService = new BookingService();
