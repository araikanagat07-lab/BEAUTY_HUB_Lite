export const MASTERS = [
  { id: 1, name: "Алина С.", category: "Маникюр", rating: 4.9, reviews: 128, image: "/images/alina.jpg",
    services: [{ name: "Маникюр с покрытием", price: 9000 }, { name: "Маникюр без покрытия", price: 7000 }] },
  { id: 2, name: "Диана К.", category: "Макияж", rating: 4.8, reviews: 94, image: "/images/diana.jpg",
    services: [{ name: "Вечерний макияж", price: 13000 }, { name: "Дневной макияж", price: 10000 }] },
  { id: 3, name: "Айгерим М.", category: "Укладка", rating: 5.0, reviews: 86, image: "/images/aigerim.jpg",
    services: [{ name: "Укладка волос", price: 9000 }, { name: "Локоны", price: 11000 }] },
  { id: 4, name: "София Н.", category: "Брови", rating: 4.9, reviews: 73, image: "/images/sofia.jpg",
    services: [{ name: "Коррекция и окрашивание", price: 8000 }, { name: "Ламинирование бровей", price: 10000 }] },
  { id: 5, name: "Мадина Т.", category: "Маникюр", rating: 4.8, reviews: 105, image: "/images/madina.jpg",
    services: [{ name: "Маникюр с покрытием", price: 8000 }, { name: "Маникюр без покрытия", price: 6000 }] },
  { id: 6, name: "Карина А.", category: "Макияж", rating: 5.0, reviews: 67, image: "/images/karina.jpg",
    services: [{ name: "Вечерний макияж", price: 12000 }, { name: "Дневной макияж", price: 9000 }] },
].map((m) => ({ ...m, price: Math.min(...m.services.map((s) => s.price)) }));

export const CATEGORIES = [
  { name: "Маникюр", price: 6000, image: "/images/manicure.jpg" },
  { name: "Макияж", price: 9000, image: "/images/makeup.jpg" },
  { name: "Укладка", price: 9000, image: "/images/hair.jpg" },
  { name: "Брови", price: 8000, image: "/images/brows.jpg" },
];

export const TIMES = ["10:00", "12:00", "14:00", "16:00", "18:00"];

export const getMaster = (id) => MASTERS.find((m) => m.id === Number(id));
export const money = (value) => `${Number(value).toLocaleString("ru-RU")} ₸`;
export const formatDate = (date) =>
  new Date(`${date}T12:00`).toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
