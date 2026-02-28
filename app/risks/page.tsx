// type RiskLevel = "High" | "Medium" | "Low";

// type Risk = {
//   id: string;
//   name: string;
//   level: RiskLevel;
//   description: string;
// };


// export default function RisksPage() {
//   const risks = [
//     {
//       title: "Growth Deceleration",
//       level: "High",
//       description:
//         "Revenue growth slows faster than expected due to saturation, weaker demand, or competitive pressure.",
//       signals: [
//         "Net retention drops",
//         "New customer adds decline",
//         "Guidance cuts / missed quarters",
//       ],
//       mitigations: [
//         "Validate TAM and pipeline quality",
//         "Check churn cohorts",
//         "Look for pricing power evidence",
//       ],
//     },
//     {
//       title: "Competitive Displacement",
//       level: "High",
//       description:
//         "A rival product becomes the default choice and erodes market share or pricing power.",
//       signals: [
//         "Discounting increases",
//         "Win-rate deteriorates",
//         "Customers mention alternatives more often",
//       ],
//       mitigations: [
//         "Assess moats (switching costs, network effects)",
//         "Monitor reviews and product velocity",
//         "Track partner/channel changes",
//       ],
//     },
//     {
//       title: "Margin Compression",
//       level: "Medium",
//       description:
//         "Costs rise or pricing weakens, reducing gross/operating margins and future earnings power.",
//       signals: [
//         "Gross margin trend down",
//         "Sales & marketing spend rising without results",
//         "Higher support / infrastructure costs",
//       ],
//       mitigations: [
//         "Check unit economics",
//         "Compare margins to peers",
//         "Look for operating leverage",
//       ],
//     },
//     {
//       title: "Balance Sheet / Liquidity Risk",
//       level: "Medium",
//       description:
//         "Debt maturities or cash needs increase risk during downturns or refinancing windows.",
//       signals: [
//         "Rising net debt",
//         "Interest coverage falls",
//         "Large maturity wall in next 24 months",
//       ],
//       mitigations: [
//         "Review debt schedule",
//         "Stress-test cash flows",
//         "Prefer net-cash / low leverage setups",
//       ],
//     },
//     {
//       title: "Regulatory / Compliance Risk",
//       level: "Medium",
//       description:
//         "New rules, penalties, or compliance costs reduce growth or increase operating burden.",
//       signals: [
//         "Fines / investigations",
//         "Policy changes in key regions",
//         "Higher legal/compliance spend",
//       ],
//       mitigations: [
//         "Track regulatory calendar",
//         "Watch disclosures and risk factors",
//         "Diversify geographic exposure",
//       ],
//     },
//     {
//       title: "Execution Risk",
//       level: "Low",
//       description:
//         "Product quality declines, roadmap slips, or operational issues increase churn and slow growth.",
//       signals: [
//         "Bug reports / outages increase",
//         "Release cadence slows",
//         "Employee turnover rises",
//       ],
//       mitigations: [
//         "Monitor uptime & customer sentiment",
//         "Track headcount by function",
//         "Watch management commentary",
//       ],
//     },
//     {
//       title: "Valuation Risk",
//       level: "High",
//       description:
//         "Even if the business performs, paying too high a price leads to poor returns.",
//       signals: [
//         "Multiple far above history/peers",
//         "Growth decelerating while multiple stays high",
//         "Hype-driven narratives dominate",
//       ],
//       mitigations: [
//         "Define a buy range",
//         "Use conservative growth assumptions",
//         "Require margin of safety",
//       ],
//     },
//   ];

//   function riskDotClass(level: RiskLevel) {
//     if (level === "High") return "bg-red-500";
//     if (level === "Medium") return "bg-amber-500";
//     return "bg-emerald-500";
//   }

//   function riskPillClass(level: RiskLevel) {
//     if (level === "High") return "bg-red-50 text-red-700 border-red-200";
//     if (level === "Medium") return "bg-amber-50 text-amber-800 border-amber-200";
//     return "bg-emerald-50 text-emerald-800 border-emerald-200";
//   }

//   return (
//     <div className="min-h-screen bg-white text-slate-900">
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <h1 className="text-2xl font-medium text-slate-900 tracking-tight mb-2">Risks</h1>
//             <p className="mt-2 text-sm text-slate-600 max-w-2xl">
//               UI-only checklist for common failure modes. Use this to pressure-test
//               your investment thesis.
//             </p>
//           </div>

//           <div className="flex gap-2">
//             <button className="border rounded-lg px-3 py-2 text-sm shadow-sm bg-slate-900 font-semibold text-white hover:bg-slate-50">
//               Add Risk (UI)
//             </button>
//             <button className="border rounded-lg px-3 py-2 text-sm shadow-sm hover:bg-slate-50">
//               Export (UI)
//             </button>
//           </div>
//         </div>

//         {/* Summary cards */}
//         <div className="mt-8 grid gap-4 sm:grid-cols-3">
//           <div className="border rounded-lg p-4 shadow-md">
//             <div className="text-sm text-slate-500">Focus</div>
//             <div className="mt-1 font-semibold">Downside-first thinking</div>
//             <div className="mt-2 text-sm text-slate-600">
//               Identify how the thesis breaks before you size a position.
//             </div>
//           </div>

//           <div className="border rounded-lg p-4 shadow-md">
//             <div className="text-sm text-slate-500">High Priority</div>
//             <div className="mt-1 font-semibold">3 risks flagged</div>
//             <div className="mt-2 text-sm text-slate-600">
//               Growth, competition, and valuation tend to dominate outcomes.
//             </div>
//           </div>

//           <div className="border rounded-lg p-4 shadow-md">
//             <div className="text-sm text-slate-500">Reminder</div>
//             <div className="mt-1 font-semibold">Watch your entry price</div>
//             <div className="mt-2 text-sm text-slate-600">
//               A great business can still be a bad investment if overpriced.
//             </div>
//           </div>
//         </div>

//         {/* Risk list */}
//         <div className="mt-10 flex items-center justify-between">
//           <h2 className="text-lg font-semibold">Risk Checklist</h2>
//           <div className="text-sm text-slate-600">{risks.length} items</div>
//         </div>

//         <div className="mt-4 space-y-4">
//           {risks.map(function (r, i) {
//             return (
//               <div key={i} className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1">
//                 <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
//                   <div className="max-w-3xl">
//                     <div className="flex items-center gap-3">
//                       <span
//                         className={
//                           "h-2.5 w-2.5 rounded-full " + riskDotClass(r.level)
//                         }
//                       />
//                       <div className="text-base font-semibold">{r.title}</div>
//                     </div>
//                     <div className="mt-2 text-sm text-slate-600">
//                       {r.description}
//                     </div>
//                   </div>

//                   <span
//                     className={
//                       "inline-flex items-center justify-center border rounded-full px-3 py-1 text-xs font-semibold " +
//                       riskPillClass(r.level)
//                     }
//                   >
//                     {r.level} Risk
//                   </span>
//                 </div>

//                 <div className="mt-5 grid gap-4 sm:grid-cols-2">
//                   <div className="rounded-lg border border-slate-200 p-4">
//                     <div className="text-sm font-semibold">Signals to Watch</div>
//                     <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 space-y-1">
//                       {r.signals.map(function (s, idx) {
//                         return <li key={idx}>{s}</li>;
//                       })}
//                     </ul>
//                   </div>

//                   <div className="rounded-lg border border-slate-200 p-4">
//                     <div className="text-sm font-semibold">
//                       Possible Mitigations
//                     </div>
//                     <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 space-y-1">
//                       {r.mitigations.map(function (m, idx) {
//                         return <li key={idx}>{m}</li>;
//                       })}
//                     </ul>
//                   </div>
//                 </div>

//                 <div className="mt-4 flex flex-wrap gap-2">
//                   <button className="border rounded-lg px-3 py-2 text-sm shadow-sm bg-slate-900 text-white font-semibold hover:bg-slate-50">
//                     Mark Reviewed (UI)
//                   </button>
//                   <button className="border rounded-lg px-3 py-2 text-sm shadow-sm hover:bg-slate-50">
//                     Add Note (UI)
//                   </button>
//                   <button className="border rounded-lg px-3 py-2 text-sm shadow-sm hover:bg-slate-50">
//                     Link to Analysis (UI)
//                   </button>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <div className="mt-8 text-xs text-slate-500">
//           Disclaimer: Example UI only. Not financial advice.
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

type RiskLevel = "High" | "Medium" | "Low";

type RiskItem = {
  title: string;
  level: RiskLevel;
  description: string;
  signals: string[];
  mitigations: string[];
};

export default function RisksPage() {
  const risks: RiskItem[] = [
    {
      title: "Growth Deceleration",
      level: "High",
      description:
        "Revenue growth slows faster than expected due to saturation, weaker demand, or competitive pressure.",
      signals: [
        "Net retention drops",
        "New customer adds decline",
        "Guidance cuts / missed quarters",
      ],
      mitigations: [
        "Validate TAM and pipeline quality",
        "Check churn cohorts",
        "Look for pricing power evidence",
      ],
    },
    {
      title: "Competitive Displacement",
      level: "High",
      description:
        "A rival product becomes the default choice and erodes market share or pricing power.",
      signals: [
        "Discounting increases",
        "Win-rate deteriorates",
        "Customers mention alternatives more often",
      ],
      mitigations: [
        "Assess moats (switching costs, network effects)",
        "Monitor reviews and product velocity",
        "Track partner/channel changes",
      ],
    },
    {
      title: "Margin Compression",
      level: "Medium",
      description:
        "Costs rise or pricing weakens, reducing gross/operating margins and future earnings power.",
      signals: [
        "Gross margin trend down",
        "Sales & marketing spend rising without results",
        "Higher support / infrastructure costs",
      ],
      mitigations: [
        "Check unit economics",
        "Compare margins to peers",
        "Look for operating leverage",
      ],
    },
    {
      title: "Balance Sheet / Liquidity Risk",
      level: "Medium",
      description:
        "Debt maturities or cash needs increase risk during downturns or refinancing windows.",
      signals: [
        "Rising net debt",
        "Interest coverage falls",
        "Large maturity wall in next 24 months",
      ],
      mitigations: [
        "Review debt schedule",
        "Stress-test cash flows",
        "Prefer net-cash / low leverage setups",
      ],
    },
    {
      title: "Regulatory / Compliance Risk",
      level: "Medium",
      description:
        "New rules, penalties, or compliance costs reduce growth or increase operating burden.",
      signals: [
        "Fines / investigations",
        "Policy changes in key regions",
        "Higher legal/compliance spend",
        "Diversification of revenue",
      ],
      mitigations: [
        "Track regulatory calendar",
        "Watch disclosures and risk factors",
        "Diversify geographic exposure",
      ],
    },
    {
      title: "Execution Risk",
      level: "Low",
      description:
        "Product quality declines, roadmap slips, or operational issues increase churn and slow growth.",
      signals: [
        "Bug reports / outages increase",
        "Release cadence slows",
        "Employee turnover rises",
      ],
      mitigations: [
        "Monitor uptime & customer sentiment",
        "Track headcount by function",
        "Watch management commentary",
      ],
    },
    {
      title: "Valuation Risk",
      level: "High",
      description:
        "Even if the business performs, paying too high a price leads to poor returns.",
      signals: [
        "Multiple far above history/peers",
        "Growth decelerating while multiple stays high",
        "Hype-driven narratives dominate",
      ],
      mitigations: [
        "Define a buy range",
        "Use conservative growth assumptions",
        "Require margin of safety",
      ],
    },
  ];

  function riskDotClass(level: RiskLevel) {
    if (level === "High") return "bg-red-500";
    if (level === "Medium") return "bg-amber-500";
    return "bg-emerald-500";
  }

  function riskPillClass(level: RiskLevel) {
    if (level === "High") return "bg-red-50 text-red-700 border-red-200";
    if (level === "Medium") return "bg-amber-50 text-amber-800 border-amber-200";
    return "bg-emerald-50 text-emerald-800 border-emerald-200";
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-medium text-slate-900 tracking-tight mb-2">
              Risks
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              UI-only checklist for common failure modes. Use this to pressure-test
              your investment thesis.
            </p>
          </div>

          <div className="flex gap-2">
            <button className="border rounded-lg px-3 py-2 text-sm shadow-sm bg-slate-900 font-semibold text-white hover:bg-slate-800">
              Add Risk (UI)
            </button>
            <button className="border rounded-lg px-3 py-2 text-sm shadow-sm hover:bg-slate-50">
              Export (UI)
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="border rounded-lg p-4 shadow-md">
            <div className="text-sm text-slate-500">Focus</div>
            <div className="mt-1 font-semibold">Downside-first thinking</div>
            <div className="mt-2 text-sm text-slate-600">
              Identify how the thesis breaks before you size a position.
            </div>
          </div>

          <div className="border rounded-lg p-4 shadow-md">
            <div className="text-sm text-slate-500">High Priority</div>
            <div className="mt-1 font-semibold">3 risks flagged</div>
            <div className="mt-2 text-sm text-slate-600">
              Growth, competition, and valuation tend to dominate outcomes.
            </div>
          </div>

          <div className="border rounded-lg p-4 shadow-md">
            <div className="text-sm text-slate-500">Reminder</div>
            <div className="mt-1 font-semibold">Watch your entry price</div>
            <div className="mt-2 text-sm text-slate-600">
              A great business can still be a bad investment if overpriced.
            </div>
          </div>
        </div>

        {/* Risk list */}
        <div className="mt-10 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Risk Checklist</h2>
          <div className="text-sm text-slate-600">{risks.length} items</div>
        </div>

        <div className="mt-4 space-y-4">
          {risks.map((r) => (
            <div
              key={r.title}
              className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3">
                    <span className={"h-2.5 w-2.5 rounded-full " + riskDotClass(r.level)} />
                    <div className="text-base font-semibold">{r.title}</div>
                  </div>
                  <div className="mt-2 text-sm text-slate-600">{r.description}</div>
                </div>

                <span
                  className={
                    "inline-flex items-center justify-center border rounded-full px-3 py-1 text-xs font-semibold " +
                    riskPillClass(r.level)
                  }
                >
                  {r.level} Risk
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 p-4">
                  <div className="text-sm font-semibold">Signals to Watch</div>
                  <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 space-y-1">
                    {r.signals.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-200 p-4">
                  <div className="text-sm font-semibold">Possible Mitigations</div>
                  <ul className="mt-2 list-disc pl-5 text-sm text-slate-700 space-y-1">
                    {r.mitigations.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button className="border rounded-lg px-3 py-2 text-sm shadow-sm bg-slate-900 text-white font-semibold hover:bg-slate-800">
                  Mark Reviewed (UI)
                </button>
                <button className="border rounded-lg px-3 py-2 text-sm shadow-sm hover:bg-slate-50">
                  Add Note (UI)
                </button>
                <button className="border rounded-lg px-3 py-2 text-sm shadow-sm hover:bg-slate-50">
                  Link to Analysis (UI)
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-xs text-slate-500">
          Disclaimer: Example UI only. Not financial advice.
        </div>
      </div>
    </div>
  );
}