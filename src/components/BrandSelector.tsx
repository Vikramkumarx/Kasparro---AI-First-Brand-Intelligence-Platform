
'use client';
import { useState } from 'react';

export default function BrandSelector() {
  const brands = ['Kasparro', 'DemoBrand', 'AI Corp'];
  const [brand, setBrand] = useState(brands[0]);

  return (
    <select
      value={brand}
      onChange={e => setBrand(e.target.value)}
      className="glass px-4 py-2 rounded-lg text-slate-100"
    >
      {brands.map(b => <option key={b}>{b}</option>)}
    </select>
  );
}
