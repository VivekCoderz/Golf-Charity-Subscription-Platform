import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Greeting */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-semibold text-white">Good morning, Vivek! 🌅</h1>
            <p className="text-indigo-300 mt-2 text-xl">
              Every small practice today brings you closer to your dream offer
            </p>
          </div>
          <Link
            to="/profile"
            className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-3xl flex items-center gap-3 transition-all font-medium"
          >
            👤 My Profile
          </Link>
        </div>

        {/* Motivational Quote */}
        <div className="bg-slate-900/80 border border-indigo-800/30 rounded-3xl p-8 mb-12 text-center">
          <p className="text-xl text-slate-200 italic max-w-2xl mx-auto">
            "The more you practice in peace, the stronger you perform under pressure."
          </p>
          <p className="text-indigo-400 text-sm mt-4">- BirdieFund</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-7 text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-4xl font-bold text-white">14</h3>
            <p className="text-slate-400 mt-1">Scores Submitted</p>
          </div>
          <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-7 text-center">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-4xl font-bold text-emerald-400">84%</h3>
            <p className="text-slate-400 mt-1">Average Performance</p>
          </div>
          <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-7 text-center">
            <div className="text-5xl mb-4">🔥</div>
            <h3 className="text-4xl font-bold text-amber-400">7</h3>
            <p className="text-slate-400 mt-1">Day Streak</p>
          </div>
          <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-7 text-center">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-4xl font-bold text-white">₹8,500</h3>
            <p className="text-slate-400 mt-1">Total Winnings</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Quick Score Entry */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8">
            <h2 className="text-2xl font-semibold text-white mb-6">Quick Score Entry</h2>
            <Link 
              to="/score-entry"
              className="block bg-gradient-to-br from-indigo-500 to-violet-500 p-10 rounded-3xl hover:scale-[1.02] transition-all text-center"
            >
              <div className="text-6xl mb-6">🏌️</div>
              <h3 className="text-2xl font-semibold text-white">Enter Your Latest Scores</h3>
              <p className="text-indigo-100 mt-3">Submit your last 5 Stableford scores</p>
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <Link
              to="/mock-interview"
              className="block bg-gradient-to-br from-indigo-500 to-violet-500 p-10 rounded-3xl hover:scale-[1.02] transition-all text-center"
            >
              <div className="text-6xl mb-6">⚡</div>
              <h3 className="text-2xl font-semibold text-white">Start AI Mock Interview</h3>
              <p className="text-indigo-100 mt-3">Practice with AI in a calm environment</p>
            </Link>

            <Link
              to="/charities"
              className="block bg-slate-900/90 border border-indigo-800/30 p-10 rounded-3xl hover:bg-slate-800 transition-all text-center"
            >
              <div className="text-6xl mb-6">❤️</div>
              <h3 className="text-2xl font-semibold text-white">Support a Charity</h3>
              <p className="text-slate-400 mt-3">Choose where your contribution goes</p>
            </Link>
          </div>
        </div>

        {/* Upcoming Drives */}
        <div className="mt-12 bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white mb-6">Upcoming Placement Drives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-indigo-700 rounded-2xl p-6 hover:border-indigo-500 transition-all">
              <div className="flex justify-between">
                <div>
                  <p className="text-white font-medium text-lg">TCS Ninja</p>
                  <p className="text-slate-400">Assistant System Engineer</p>
                </div>
                <div className="text-right">
                  <p className="text-indigo-400">5 April 2026</p>
                  <span className="inline-block px-5 py-1 mt-3 bg-indigo-600 text-white text-sm rounded-full">Register Now</span>
                </div>
              </div>
            </div>

            <div className="border border-indigo-700 rounded-2xl p-6 hover:border-indigo-500 transition-all">
              <div className="flex justify-between">
                <div>
                  <p className="text-white font-medium text-lg">Infosys InfyTQ</p>
                  <p className="text-slate-400">Specialist Programmer</p>
                </div>
                <div className="text-right">
                  <p className="text-indigo-400">12 April 2026</p>
                  <span className="inline-block px-5 py-1 mt-3 bg-indigo-600 text-white text-sm rounded-full">Register Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;