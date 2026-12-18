export const EXTRAS = [
  { id: "design", name: "дизайн", price: 2000, image: "/images/nails1.jpg" },
  { id: "strength", name: "укрепление", price: 1500, image: "/images/nails2.jpg" },
  { id: "removal", name: "снятие покрытия", price: 1000, image: "/images/nails3.jpg" },
];

class ExtraDecorator {
  constructor(service, extra) {
    this.service = service;
    this.extra = extra;
  }

  getName() { return `${this.service.getName()} + ${this.extra.name}`; }
  getPrice() { return this.service.getPrice() + this.extra.price; }
  canHaveExtras() { return this.service.canHaveExtras(); }
}

export function addExtras(service, selectedIds) {
  let result = service;
  for (const extra of EXTRAS) {
    if (selectedIds.includes(extra.id)) {
      result = new ExtraDecorator(result, extra);
    }
  }
  return result;
}
