export class Service {
  #name;
  #price;

  constructor(name, price) {
    this.#name = name;
    this.#price = price;
  }

  getName() { return this.#name; }
  getPrice() { return this.#price; }
  canHaveExtras() { return false; }
}

class Manicure extends Service {
  canHaveExtras() { return true; }
}
class Makeup extends Service {}
class Hair extends Service {}
class Brows extends Service {}

class ServiceCreator {
  create(name, price) { return new Service(name, price); }
}
class ManicureCreator extends ServiceCreator {
  create(name, price) { return new Manicure(name, price); }
}
class MakeupCreator extends ServiceCreator {
  create(name, price) { return new Makeup(name, price); }
}
class HairCreator extends ServiceCreator {
  create(name, price) { return new Hair(name, price); }
}
class BrowsCreator extends ServiceCreator {
  create(name, price) { return new Brows(name, price); }
}

const creators = {
  Маникюр: new ManicureCreator(),
  Макияж: new MakeupCreator(),
  Укладка: new HairCreator(),
  Брови: new BrowsCreator(),
};

export function createService(category, name, price) {
  const creator = creators[category] ?? new ServiceCreator();
  return creator.create(name, price);
}
