class DiscountStrategy {
  apply() { throw new Error("Метод apply() должен быть у каждой стратегии"); }
}

class NoDiscount extends DiscountStrategy {
  apply() { return 0; }
}

class PercentDiscount extends DiscountStrategy {
  constructor(percent) { super(); this.percent = percent; }
  apply(sum) { return Math.round((sum * this.percent) / 100); }
}

class FixedDiscount extends DiscountStrategy {
  constructor(amount) { super(); this.amount = amount; }
  apply(sum) { return Math.min(this.amount, sum); }
}

const PROMO_CODES = {
  BEAUTY10: new PercentDiscount(10),
  VIP20: new PercentDiscount(20),
  WELCOME2000: new FixedDiscount(2000),
};

export function getDiscount(code = "") {
  return PROMO_CODES[code.trim().toUpperCase()] ?? new NoDiscount();
}
