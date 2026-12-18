class BookingStore {
  #key = "bh_bookings";

  getAll() {
    try { return JSON.parse(localStorage.getItem(this.#key)) ?? []; }
    catch { return []; }
  }

  #save(list) { localStorage.setItem(this.#key, JSON.stringify(list)); }

  add(booking) { this.#save([...this.getAll(), booking]); }

  update(id, changes) {
    const list = this.getAll().map((b) => (b.id === id ? { ...b, ...changes } : b));
    this.#save(list);
    return list.find((b) => b.id === id);
  }

  isBusy(masterId, date, time) {
    return this.getAll().some(
      (b) => b.masterId === masterId && b.date === date && b.time === time && b.status !== "cancelled",
    );
  }
}

export const bookingStore = new BookingStore();
