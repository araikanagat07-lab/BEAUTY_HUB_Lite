class BookingState {
  constructor(name, label) {
    this.name = name;
    this.label = label;
  }
  confirm() { return null; }
  complete() { return null; }
  cancel() { return null; }
}

class PendingState extends BookingState {
  constructor() { super("pending", "Ожидает подтверждения"); }
  confirm() { return new ConfirmedState(); }
  cancel() { return new CancelledState(); }
}

class ConfirmedState extends BookingState {
  constructor() { super("confirmed", "Подтверждена"); }
  complete() { return new CompletedState(); }
  cancel() { return new CancelledState(); }
}

class CompletedState extends BookingState {
  constructor() { super("completed", "Завершена"); }
}

class CancelledState extends BookingState {
  constructor() { super("cancelled", "Отменена"); }
}

const STATES = {
  pending: PendingState,
  confirmed: ConfirmedState,
  completed: CompletedState,
  cancelled: CancelledState,
};

export function getState(name) {
  return new STATES[name]();
}
