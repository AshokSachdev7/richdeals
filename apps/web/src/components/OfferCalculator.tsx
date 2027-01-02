"use client";

import { useState } from "react";

const fields = ["Item price (₹)", "Instant discount (₹)", "Delivery and fees (₹)", "Other seller’s total (₹)"];
const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export default function OfferCalculator() {
  const [values, setValues] = useState(["", "", "", ""]);
  const [price, discount, fees, other] = values.map(v => Math.round(Number(v) * 100));
  const total = price - discount + fees;
  const invalid = values.some(v => v && !/^\d+(\.\d{1,2})?$/.test(v)) || discount > price;
  return (
    <section className="my-6 rounded-2xl border bg-white p-5" aria-labelledby="offer-calculator">
      <h2 id="offer-calculator" className="font-display text-xl font-bold text-ink">Compare checkout prices</h2>
      <p className="my-3 text-sm text-gray-600">Use the same model and pack size. Count only discounts applied at checkout. Leave future cashback and exchange credits out.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((field, i) => (
          <label className="text-sm font-semibold" key={field}>{field}
            <input className="mt-1 block w-full rounded-lg border px-3 py-2" inputMode="decimal" maxLength={12}
              placeholder={i === 0 ? "e.g. 2500" : "Optional"} value={values[i]}
              onChange={e => setValues(values.map((v, j) => i === j ? e.target.value : v))} />
          </label>
        ))}
      </div>
      <output className="mt-4 block font-semibold text-brand" aria-live="polite">
        {invalid ? "Enter non-negative amounts with up to two decimals. The discount cannot exceed the price."
          : !values[0] ? "Enter an item price to start."
          : <>Pay {money.format(total / 100)}{values[3] && (total === other ? " · Same total" :
            ` · ${money.format(Math.abs(other - total) / 100)} ${total < other ? "less" : "more"} than the other seller`)}</>}
      </output>
    </section>
  );
}
