import { formatMoney } from "@/lib/format-money";

export function CashFlow({ receipts, expenses }: { receipts: number[]; expenses: number[] }) {
  const points = [
    { id: "receipts", label: "Thu", color: "#5040dc", values: receipts },
    { id: "expenses", label: "Chi", color: "#a260e9", values: expenses },
  ];
  const x = (index: number) => 143 + index * 163;
  const y = (amount: number) => 177 - amount / 8000000 * 155;

  return (
    <section className="panel cash-flow" aria-labelledby="cash-flow-heading">
      <h2 id="cash-flow-heading">Dòng tiền theo tuần</h2>
      <svg viewBox="0 0 700 210" role="img" aria-label={receipts.map((amount, index) =>
        `Tuần ${index + 1}: thu ${formatMoney(amount)}, chi ${formatMoney(expenses[index])}`).join(". ")}>
        {[0, 2000000, 4000000, 6000000, 8000000].map((amount) => (
          <g key={amount}>
            <line x1="106" x2="675" y1={y(amount)} y2={y(amount)} stroke="#dde2ee" strokeDasharray={amount ? "3 3" : undefined} />
            <text x="96" y={y(amount) + 4} textAnchor="end">{formatMoney(amount)}</text>
          </g>
        ))}
        {receipts.map((_, index) => (
          <text key={index} x={x(index)} y="201" textAnchor="middle">Tuần {index + 1}</text>
        ))}
        {points.map(({ id, label, color, values }) => (
          <g key={id}>
            <polyline fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round"
              strokeDasharray={id === "expenses" ? "6 4" : undefined}
              points={values.map((amount, index) => `${x(index)},${y(amount)}`).join(" ")} />
            {values.map((amount, index) => (
              <circle key={index} cx={x(index)} cy={y(amount)} r="4.5" fill="white" stroke={color} strokeWidth="2">
                <title>{`${label} tuần ${index + 1}: ${formatMoney(amount)}`}</title>
              </circle>
            ))}
          </g>
        ))}
      </svg>
      <div className="legend"><span>Thu</span><span>Chi</span></div>
    </section>
  );
}
