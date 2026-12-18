class ByRating {
  label = "Лучший рейтинг";
  sort(list) { return [...list].sort((a, b) => b.rating - a.rating); }
}

class ByPopularity {
  label = "Популярные";
  sort(list) { return [...list].sort((a, b) => b.reviews - a.reviews); }
}

class ByPrice {
  label = "Сначала дешевле";
  sort(list) { return [...list].sort((a, b) => a.price - b.price); }
}

export const RECOMMEND = {
  rating: new ByRating(),
  popular: new ByPopularity(),
  price: new ByPrice(),
};

export function recommend(masters, strategyKey = "rating", limit = masters.length) {
  return RECOMMEND[strategyKey].sort(masters).slice(0, limit);
}
