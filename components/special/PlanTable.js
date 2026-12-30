import renderParts from "./renderParts";
import SectionHeading from "./SectionHeading";

/**
 * Plan comparison: one column per plan, one feature per cell. Separate from
 * CostTable, which styles its second column as a price and its last row as a
 * total.
 *
 * Props: { eyebrow?, title?, columns, rows, footnote?: string|parts[] }
 */
export default function PlanTable({ eyebrow, title, columns = [], rows = [], footnote }) {
  return (
    <section className="special-cost-table full-section">
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mx-auto max-w-4xl animate fadeUp">
          <div className="overflow-hidden rounded-xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] table-fixed text-left">
                <thead>
                  <tr className="bg-black-light">
                    {columns.map((c) => (
                      <th key={c} scope="col" className="px-5 py-4 font-22 font-semibold text-primary">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, r) => (
                    <tr key={r} className="border-t border-white/10">
                      {row.map((cell, i) => (
                        <td key={i} className="px-5 py-4 align-top text-muted">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {footnote && <p className="mt-4 text-center text-sm text-muted">{renderParts(footnote)}</p>}
        </div>
      </div>
    </section>
  );
}
