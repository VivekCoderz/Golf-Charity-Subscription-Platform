import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-2xl flex items-center justify-center text-2xl">
            🪶
          </div>
          <h1 className="text-2xl font-semibold">BirdieFund</h1>
        </div>
        
        <div className="flex items-center gap-8">
          <Link to="/charities" className="hover:text-indigo-400 transition-colors">Charities</Link>
          <Link to="/draws" className="hover:text-indigo-400 transition-colors">Draws</Link>
          <Link to="/login" className="px-6 py-3 border border-slate-600 rounded-2xl hover:bg-slate-800 transition-all">
            Sign In
          </Link>
          <Link 
            to="/register" 
            className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl font-semibold hover:scale-105 transition-all"
          >
            Join Now — ₹499/month
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-24 pb-20 px-6 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-slate-800 rounded-full px-5 py-2 mb-8">
          <span className="text-emerald-400">❤️</span>
          <span className="text-sm font-medium">10% of every subscription goes to charity</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-semibold leading-tight mb-6">
          Play Golf.<br />
          Win Prizes.<br />
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            Change Lives.
          </span>
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Subscribe monthly. Enter your golf scores. Win cash prizes every month.<br />
          A portion of your subscription directly supports golf charities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/register"
            className="px-10 py-5 bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold rounded-3xl text-lg hover:scale-105 transition-all shadow-xl shadow-indigo-500/30"
          >
            Start Subscription — Only ₹499/month
          </Link>
          <Link 
            to="/draws"
            className="px-10 py-5 border border-slate-600 rounded-3xl text-lg hover:bg-slate-800 transition-all"
          >
            See How Draws Work
          </Link>
        </div>

        <p className="text-slate-500 text-sm mt-6">Cancel anytime • No hidden fees</p>
      </div>

      {/* Trust Bar */}
      <div className="border-t border-b border-slate-800 py-6">
        <div className="max-w-5xl mx-auto flex justify-center gap-12 text-slate-400 text-sm">
          <div>₹87+ Lakh Donated</div>
          <div>1,200+ Golfers</div>
          <div>Monthly Cash Prizes</div>
          <div>Secure Payments</div>
        </div>
      </div>

      {/* How It Works */}
      <div className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-semibold text-center mb-16">How BirdieFund Works</h2>
        
        <div className="grid md:grid-cols-3 gap-10">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-indigo-900/50 rounded-3xl flex items-center justify-center text-4xl mb-6">1️⃣</div>
            <h3 className="text-2xl font-semibold mb-3">Subscribe</h3>
            <p className="text-slate-400">Choose monthly or yearly plan. Get instant access.</p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-indigo-900/50 rounded-3xl flex items-center justify-center text-4xl mb-6">2️⃣</div>
            <h3 className="text-2xl font-semibold mb-3">Enter Scores</h3>
            <p className="text-slate-400">Submit your last 5 Stableford scores easily.</p>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 mx-auto bg-indigo-900/50 rounded-3xl flex items-center justify-center text-4xl mb-6">3️⃣</div>
            <h3 className="text-2xl font-semibold mb-3">Win &amp; Give Back</h3>
            <p className="text-slate-400">Participate in monthly draws and support charities.</p>
          </div>
        </div>
      </div>

      {/* Charity Impact */}
      <div className="bg-slate-900 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-semibold mb-6">Every Round Makes a Difference</h2>
          <p className="text-slate-400 text-lg mb-12">
            10% of your subscription fee directly supports golf-related charities across India.
          </p>
          
          <Link 
            to="/charities" 
            className="inline-block px-10 py-4 border border-indigo-500 text-indigo-400 rounded-3xl hover:bg-indigo-950 transition-all"
          >
            Explore Charities We Support →
          </Link>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-24 px-6 text-center">
        <h2 className="text-5xl font-semibold mb-6">Ready to start your journey?</h2>
        <p className="text-slate-400 mb-10 max-w-md mx-auto">
          Join thousands of golfers winning prizes and making a real impact.
        </p>
        <Link 
          to="/register"
          className="px-12 py-6 bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-xl font-semibold rounded-3xl hover:scale-105 transition-all inline-block"
        >
          Join BirdieFund Today
        </Link>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-6 text-center text-slate-500 text-sm">
        © 2026 BirdieFund • Made for Digital Heroes Assignment
      </footer>
    </div>
  );
};

export default Home;