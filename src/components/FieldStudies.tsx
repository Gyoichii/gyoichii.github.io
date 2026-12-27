"use client";

import { useState } from "react";

const shops = [
  { id: "noodles", name: "Noodles", text: "A small vertical line on the right identifies the station branch." },
  { id: "soy", name: "Soy milk", text: "The longer shop name sits over a blue menu and a red branch name." },
  { id: "buns", name: "Steamed buns", text: "A wheat stalk takes up the first column. Look for the sun-faded band along the bottom." },
  { id: "flatbread", name: "Flatbread", text: "The owner’s name stays white. The larger yellow characters say what’s for sale." },
];

export function SignStudy() {
  const [shop, choose] = useState(shops[2]);
  const [aged, setAged] = useState(true);
  return <figure className="field-study">
    <div className="study-controls">
      <div role="group" aria-label="Choose a business">
        {shops.map(s => <button className="command" type="button" aria-pressed={shop === s}
          key={s.id} onClick={() => choose(s)}>{s.name}</button>)}
      </div>
      <label><input type="checkbox" checked={aged} onChange={e => setAged(e.target.checked)} /> Weathering</label>
    </div>
    <img width="1080" height="346" loading="lazy" alt={shop.name + (aged ? ", weathered sign" : ", newly printed sign")}
      src={"/media/rivering/signs/" + shop.id + (aged ? "" : "-new") + ".webp"} />
    <figcaption aria-live="polite">{shop.text}</figcaption>
  </figure>;
}

function density(mean: number, sigma: number) {
  // The same horizontal and vertical scales apply to both probability densities.
  return Array.from({ length: 201 }, (_, i) => {
    const grams = 800 + 2 * i;
    const height = 2400 / sigma * Math.exp(-0.5 * ((grams - mean) / sigma) ** 2);
    return (i === 0 ? "M" : "L") + (36 + i * 2) + "," + (156 - height).toFixed(3);
  }).join(" ");
}

export function WeighingStudy() {
  const [count, setCount] = useState(4);
  const [biased, setBiased] = useState(false);
  const mean = biased ? 1020 : 1000;
  const error = 60 / Math.sqrt(count);
  return <figure className="field-study">
    <div className="study-controls">
      <div role="group" aria-label="Readings per average">
        {[4, 9].map(n => <button className="command" key={n} type="button" aria-pressed={n === count}
          onClick={() => setCount(n)}>{n} readings</button>)}
      </div>
      <label><input type="checkbox" checked={biased} onChange={e => setBiased(e.target.checked)} /> Add 20 g bias</label>
    </div>
    <svg viewBox="0 0 472 193" role="img" aria-label={"Probability density in grams. Both curves centre on " + mean + " g. Standard error " + error + " g."}>
      {[800, 900, 1000, 1100, 1200].map(g => <g key={g} transform={"translate(" + (g - 764) + " 0)"}>
        <path d="M0 18V156" stroke={g === 1000 ? "#8b5555" : "#d6dadd"} strokeDasharray="3 3" />
        <text y="176" textAnchor="middle" fontSize="13">{g} g</text>
      </g>)}
      <path d="M36 156H436" stroke="#858b8d" />
      <path d={density(mean, error) + " V156 H36 Z"} fill="#d9eeea" fillOpacity=".75" />
      <path d={density(mean, 60)} fill="none" stroke="#504f67" strokeDasharray="5 4" strokeWidth="2" />
      <path d={density(mean, error)} fill="none" stroke="#006861" strokeWidth="2.5" />
      <text x="38" y="29" fontSize="13" fill="#504f67">– – Single reading</text>
      <text x="38" y="49" fontSize="13" fill="#006861">━━ Mean of {count}</text>
    </svg>
    <figcaption aria-live="polite"><strong>Centre {mean.toLocaleString("en-US")} g · Standard error {error} g.</strong>{" "}
      {biased ? "The average still overshoots by 20 g." : "Both curves centre on the parcel’s true weight."}</figcaption>
  </figure>;
}
