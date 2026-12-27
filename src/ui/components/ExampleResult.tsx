import React, { useMemo } from "react";
import { createTestDataProject } from "../../domain/testdata";
import { calculateAll } from "../../domain/finance";

/** Compact result of the invented test company, computed with the same formulas as the workspace. */
export function ExampleResult({ de, onOpen }: { de: boolean; onOpen: () => void }) {
  const rows = useMemo(() => {
    const p = createTestDataProject();
    return calculateAll(p.process, p.assumptions, p.scenarios).map((r, i) => ({ name: p.scenarios[i].name, saving: r.annualNetSavings, payback: r.paybackMonths }));
  }, []);
  const max = Math.max(1, ...rows.map((r) => Math.abs(r.saving)));
  const num = new Intl.NumberFormat(de ? "de-DE" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  return (
    <section className="wl-ex" aria-label={de ? "Beispielergebnis" : "Example result"}>
      <p className="wl-ex-h">{de ? "Beispiel: Netto Ersparnis pro Jahr (erfundene Testfirma, Schätzung)" : "Example: net savings per year (invented test company, estimate)"}</p>
      <ul>
        {rows.map((r) => (
          <li key={r.name}>
            <span className="wl-ex-n">{r.name}</span>
            <span className="wl-ex-bar"><i className={r.saving < 0 ? "neg" : ""} style={{ width: `${(Math.abs(r.saving) / max) * 100}%` }} /></span>
            <b>{num.format(r.saving)}</b>
            <small>{r.payback == null ? (de ? "rechnet sich nicht" : "no payback") : de ? `Amortisation ${Math.ceil(r.payback)} Mon.` : `payback ${Math.ceil(r.payback)} mo.`}</small>
          </li>
        ))}
      </ul>
      <button className="wl-go" onClick={onOpen}>{de ? "Dieses Beispiel öffnen" : "Open this example"} →</button>
    </section>
  );
}
