import React from "react";

const stores = [
  { name: "Gateway str", value: 87.4 },
  { name: "The Rustic Fox", value: 73.1 },
  { name: "Velvet Vine", value: 59.8 },
  { name: "Blue Harbor", value: 58.6 },
  { name: "Nebula Novelties", value: 39.5 },
];

const TopStoresCard = () => (
  <div className="bg-white/60 rounded-lg p-5 shadow min-h-[120px] flex flex-col w-full">
    <div className="text-base font-semibold mb-3">Top 10 Stores by sales</div>
    <div className="flex-1 space-y-2">
      {stores.map((store, idx) => (
        <div key={store.name} className="flex items-center text-xs">
          <span className="w-[110px] truncate">{store.name}</span>
          <div className="flex-1 mx-2 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-500 rounded-full"
              style={{ width: `${store.value}%` }}
            ></div>
          </div>
          <span className="text-slate-700 font-semibold">{store.value}k</span>
        </div>
      ))}
    </div>
  </div>
);

export default TopStoresCard;


