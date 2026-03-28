import { Link } from 'react-router-dom';

const Charities = () => {
  const charities = [
    {
      name: "Kids Golf Foundation",
      desc: "Providing golf equipment, coaching, and opportunities to underprivileged children.",
      impact: "₹4.2 Lakh donated this year",
      emoji: "🧒"
    },
    {
      name: "Women in Golf India",
      desc: "Empowering women and girls through golf training and scholarships.",
      impact: "₹2.8 Lakh donated this year",
      emoji: "👩‍🦰"
    },
    {
      name: "Green Fairways Trust",
      desc: "Environmental conservation of golf courses and sustainable practices.",
      impact: "₹1.9 Lakh donated this year",
      emoji: "🌳"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-white mb-4">Support a Charity</h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            A portion of every subscription goes to golf-related charities. 
            You can choose or increase your contribution anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {charities.map((c, i) => (
            <div key={i} className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8 hover:border-indigo-500 transition-all">
              <div className="text-6xl mb-6">{c.emoji}</div>
              <h3 className="text-2xl font-semibold text-white mb-4">{c.name}</h3>
              <p className="text-slate-300 mb-8">{c.desc}</p>
              <p className="text-emerald-400 font-medium">{c.impact}</p>
              <button className="mt-8 w-full py-4 bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-white font-medium">
                Support This Charity
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Charities;