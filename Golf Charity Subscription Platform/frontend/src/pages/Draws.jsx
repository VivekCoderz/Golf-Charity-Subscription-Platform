import { Link } from 'react-router-dom';

const Draws = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-semibold text-white mb-4 text-center">Monthly Prize Draws</h1>
        <p className="text-slate-400 text-center mb-12">Win cash prizes while supporting golf charities</p>

        {/* Current Draw */}
        <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-10 mb-12">
          <div className="flex justify-between mb-8">
            <div>
              <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm">March 2026 Draw</span>
              <h2 className="text-3xl font-semibold text-white mt-4">This Month's Prize Pool</h2>
              <p className="text-5xl font-bold text-emerald-400 mt-2">₹2,45,000</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400">Draw in</p>
              <p className="text-6xl font-bold text-indigo-400">18 days</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 rounded-2xl p-6 text-center">
              <p className="text-emerald-400 text-sm">5-Number Match</p>
              <p className="text-4xl font-bold text-white">₹98,000</p>
              <p className="text-xs text-slate-500 mt-2">(Jackpot - Rolls over)</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-6 text-center">
              <p className="text-emerald-400 text-sm">4-Number Match</p>
              <p className="text-4xl font-bold text-white">₹85,750</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-6 text-center">
              <p className="text-emerald-400 text-sm">3-Number Match</p>
              <p className="text-4xl font-bold text-white">₹61,250</p>
            </div>
          </div>
        </div>

        {/* Past Draws */}
        <h2 className="text-2xl font-semibold text-white mb-6">Past Draws</h2>
        <div className="space-y-4">
          {[
            { month: "February 2026", winner: "Rahul Sharma", amount: "₹45,000", match: "4-Number Match" },
            { month: "January 2026", winner: "Priya Patel", amount: "₹92,000", match: "5-Number Match" },
          ].map((draw, i) => (
            <div key={i} className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-6 flex justify-between items-center">
              <div>
                <p className="font-medium text-white">{draw.month}</p>
                <p className="text-slate-400">{draw.winner} won {draw.amount}</p>
              </div>
              <div className="text-emerald-400 font-medium">{draw.match}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Draws;