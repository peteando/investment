// export default function DashboardPage() {
//   return (
//     <div>
//       <h1 className="text-2xl font-bold">Dashboard</h1>
//       <p>If you can see this, routing + export are correct.</p>
//     </div>
//   );
// }



import Link from "next/link";
import { FileText,  BrainCircuit, TrendingUp, ThumbsUp, Award, } from "lucide-react";

type Stat = {
  label: string;
  value: number;
  icon: React.ElementType;
  gradient: string;
  shadowColor: string;
};

type InvestmentCard = {
  id: string;
  name: string;
  type: string;
  allocation: string;
  expectedIRR: string;
  horizon: string;
  risk: "Low" | "Moderate" | "High";
  thesis: string;
  link: string;
};

type ActivityItem = {
  id: string;
  type: "document" | "quiz";
  description: string;
  timestamp: string;
  link: string;
};

const stats: Stat[] = [
  {
    label: "Total Investments",
    value: 12,
    icon: FileText,
    gradient: "from-blue-400 to-cyan-500",
    shadowColor: "shadow-blue-500/25",
  },
  {
    label: "average Score",
    value: 62,
    icon: Award,
    gradient: "from-purple-400 to-pink-500",
    shadowColor: "shadow-purple-500/25",
  },
  {
    label: "strong",
    value: 2,
    icon: ThumbsUp,
    gradient: "from-emerald-400 to-teal-500",
    shadowColor: "shadow-emerald-500/25",
  },
  {
    label: "watch/risky",
    value: 0/2,
    icon: ThumbsUp,
    gradient: "from-emerald-400 to-teal-500",
    shadowColor: "shadow-emerald-500/25",
  },
];

const activity: ActivityItem[] = [
  {
    id: "1",
    type: "document",
    description: "Networking Fundamentals.pdf",
    timestamp: "Feb 20 • 2:11pm",
    link: "/documents/1",
  },
  {
    id: "2",
    type: "quiz",
    description: "HTTP & REST Basics",
    timestamp: "Feb 19 • 9:05pm",
    link: "/quizzes/2",
  },
  {
    id: "3",
    type: "document",
    description: "TypeScript Notes — Generics",
    timestamp: "Feb 18 • 7:22pm",
    link: "/documents/3",
  },
];



  const topInvestments: InvestmentCard[] = [
    {
      id: "1",
      name: "Melbourne Logistics Estate (Off‑Market)",
      type: "Industrial Real Estate",
      allocation: "$4.2M",
      expectedIRR: "18–22%",
      horizon: "5–7 yrs",
      risk: "Moderate",
      thesis:
        "Off‑market acquisition of prime logistics land near Port of Melbourne. Limited supply and strong tenant demand create asymmetric upside with downside protected by land value.",
      link: "/investments/1",
    },
    {
      id: "2",
      name: "Southern Oncology Clinics Platform",
      type: "Private Equity",
      allocation: "$2.8M",
      expectedIRR: "22–26%",
      horizon: "4–6 yrs",
      risk: "Moderate",
      thesis:
        "Platform investment to consolidate fragmented oncology clinics. Value creation through operational improvements, scale efficiencies, and eventual exit to institutional healthcare buyer.",
      link: "/investments/2",
    },
    {
      id: "3",
      name: "Victorian Grid Battery Storage Assets",
      type: "Infrastructure",
      allocation: "$5.5M",
      expectedIRR: "14–17%",
      horizon: "10 yrs",
      risk: "Low",
      thesis:
        "Strategic battery storage assets contracted with utilities. Long‑term contracted revenues with inflation linkage and strong government policy tailwinds.",
      link: "/investments/3",
    },
  ];

  const dotClass = (risk: InvestmentCard["risk"]) => {
    if (risk === "Low") return "bg-gradient-to-r from-emerald-400 to-teal-500";
    if (risk === "Moderate") return "bg-gradient-to-r from-amber-400 to-orange-500";
    return "bg-gradient-to-r from-rose-400 to-red-500";
  };

export default function DashboardPage() {
  return (
    <div className="min-h-screen relative">
      {/* subtle dot grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-[length:16px_16px] opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-medium text-slate-900 tracking-tight mb-1">
              Dashboard
            </h1>
            <p className="text-slate-500 text-sm">
              Track your investment activity.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/documents"
              className="rounded-lg border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium hover:bg-white"
            >
              View documents
            </Link>
            <Link
              href="/flashcards"
              className="rounded-lg bg-slate-900 text-white px-4 py-2 text-sm font-medium hover:opacity-90"
            >
              Create analysis
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {stat.label}
                </span>

                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg ${stat.shadowColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
              </div>

              <div className="mt-3 text-3xl font-semibold text-slate-900 tracking-tight">
                {stat.value}
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Updated recently
              </p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-slate-600" strokeWidth={2} />
            </div>
            <h3 className="text-xl font-medium text-slate-900 tracking-tight">
              Top Investments
            </h3>
          </div>

          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activity.map((a) => (
              <div
                key={a.id}
                className="group flex items-center justify-between p-4 rounded-xl bg-slate-50/50 border border-slate-200/60 hover:bg-white hover:border-slate-300/60 hover:shadow-md transition-all duration-200"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        a.type === "document"
                          ? "bg-gradient-to-r from-blue-400 to-cyan-500"
                          : "bg-gradient-to-r from-emerald-400 to-teal-500"
                      }`}
                    />
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {a.type === "document" ? "Accessed Document: " : "Attempted Quiz: "}
                      <span className="text-slate-700">{a.description}</span>
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 pl-4">{a.timestamp}</p>
                </div>

                <Link
                  href={a.link}
                  className="ml-4 px-4 py-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all duration-200 whitespace-nowrap"
                >
                  View
                </Link>
              </div>
            ))}
          </div> */}

          {/* Improved grid container */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  {topInvestments.map((a) => (

    /* Card */
    <div
      key={a.id}
      className="group flex flex-col justify-between p-5 rounded-xl bg-slate-50/50 border border-slate-200/60 hover:bg-white hover:border-slate-300/60 hover:shadow-md transition-all duration-200 min-h-[220px]"
    >

      {/* Top section */}
      <div>

        {/* Type row */}
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2.5 h-2.5 rounded-full ${dotClass(a.risk)}`} />

          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            {a.type}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-base font-semibold text-slate-900 leading-snug mb-3">
          {a.name}
        </h3>

        {/* Metrics */}
        <div className="space-y-1 text-sm mb-3">

          <div className="flex justify-between">
            <span className="text-slate-500">Allocation</span>
            <span className="font-semibold text-slate-900">
              {a.allocation}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Expected IRR</span>
            <span className="font-semibold text-emerald-600">
              {a.expectedIRR}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Horizon</span>
            <span className="font-semibold text-slate-900">
              {a.horizon}
            </span>
          </div>

        </div>

        {/* Thesis */}
        <p className="text-sm text-slate-600 leading-relaxed">
          {a.thesis}
        </p>

      </div>
      {/* End Top section */}


      {/* Bottom section */}
      <div className="flex justify-end mt-4">

        <a
          href={a.link}
          className="px-4 py-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all duration-200"
        >
          View
        </a>

      </div>
      {/* End Bottom section */}

    </div>
    /* End Card */

  ))}

</div>
{/* End Grid */}





          {/* Empty state (optional) */}
          {/* 
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-4">
              <Clock className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-sm text-slate-600">No recent activity yet.</p>
            <p className="text-xs text-slate-500 mt-1">Start learning to see your progress here</p>
          </div>
          */}
        </div>
      </div>
    </div>
  );
}