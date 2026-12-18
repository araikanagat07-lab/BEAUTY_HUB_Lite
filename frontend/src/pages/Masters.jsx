import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MASTERS, CATEGORIES } from "../data";
import { RECOMMEND, recommend } from "../patterns/RecommendStrategy";
import MasterCard from "./MasterCard";

export default function Masters() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState(params.get("category") ?? "Все");
  const [sortBy, setSortBy] = useState("rating");

  const filtered = MASTERS.filter((m) => category === "Все" || m.category === category);
  const list = recommend(filtered, sortBy);

  return (
    <>
      <h1>Мастера</h1>
      <div className="filters">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Все</option>
          {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          {Object.entries(RECOMMEND).map(([key, strategy]) => (
            <option key={key} value={key}>{strategy.label}</option>
          ))}
        </select>
      </div>
      <div className="grid">
        {list.map((m) => <MasterCard master={m} key={m.id} />)}
      </div>
    </>
  );
}
