export default function InvestmentAnalysisPreview() {
  const questions = [
    {
      title: "Competitive Advantage",
      q: "What specific competitive advantage protects this company from competitors?",
      a: "The company benefits from high switching costs because customers integrate the software deeply into daily workflows. Once embedded, replacing it would disrupt operations. It also has brand trust and scale advantages that make it difficult for smaller competitors to win customers.",
    },
    {
      title: "Revenue Growth",
      q: "Has revenue grown consistently over the past 5 years? What is the growth rate?",
      a: "Revenue has grown steadily over time due to recurring subscriptions and expansion within existing customers. Growth comes from both new customers and increasing usage by current customers.",
    },
    {
      title: "Profitability",
      q: "Is the company profitable, and are profit margins stable or improving?",
      a: "The company is profitable and margins are stable. As revenue increases, fixed costs grow more slowly, improving operating efficiency over time.",
    },
    {
      title: "Free Cash Flow",
      q: "Does the company generate consistent and growing free cash flow?",
      a: "Yes. The business generates strong free cash flow because it requires relatively low capital investment and customers pay regularly for continued access.",
    },
    {
      title: "Debt",
      q: "Is the company’s debt level reasonable relative to earnings and cash flow?",
      a: "Debt levels are manageable relative to earnings and cash flow. The company can comfortably service its obligations without putting the business at risk.",
    },
    {
      title: "Understandability",
      q: "Can you clearly explain how the company makes money in simple terms?",
      a: "The company sells subscriptions. Customers pay recurring fees to use the software platform. Revenue increases as more customers join and existing customers expand usage.",
    },
    {
      title: "Market",
      q: "Is the company operating in a large and expanding market?",
      a: "Yes. The shift toward digital tools and automation means demand for software solutions continues to grow, expanding the potential customer base.",
    },
    {
      title: "Management",
      q: "Has management made good decisions with profits?",
      a: "Management reinvests in product development and growth, which strengthens the competitive position and supports long-term expansion.",
    },
    {
      title: "Valuation",
      q: "Is the stock price reasonable relative to earnings, growth, and cash flow?",
      a: "The valuation appears reasonable given the company’s growth, profitability, and recurring revenue model.",
    },
    {
      title: "Long-term Thesis",
      q: "What specific factors will drive growth over the next 5–10 years?",
      a: "Growth will come from gaining new customers, expanding internationally, improving the product, and increasing revenue per customer.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">

        <h1 className="text-2xl font-medium text-slate-900 tracking-tight mb-2">
          Investment Analysis 
        </h1>
        <p className="text-slate-500 text-sm mb-6">
              View Q and A related to investment viability.
            </p>

        <div className="space-y-4">
          <div className="   bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1">
            <div className="text-sm text-gray-500">Company</div>
            <div className="text-lg font-semibold">Example Company</div>
          </div>

          {/* <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1">
            <div className="text-sm text-gray-500">Ticker</div>
            <div className="text-lg font-semibold">EXMPL</div>
          </div> */}
        </div>

        <div className="mt-8 space-y-6">
          {questions.map(function(item, index) {
            return (
              <div key={index} className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1">

                <div className="text-sm text-gray-500 mb-1">
                  Question {index + 1} — {item.title}
                </div>

                <div className="font-semibold mb-3">
                  {item.q}
                </div>

                <div>
                  <div className="text-sm text-gray-500 mb-1">
                    Answer
                  </div>

                  <div className="text-gray-800">
                    {item.a}
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
