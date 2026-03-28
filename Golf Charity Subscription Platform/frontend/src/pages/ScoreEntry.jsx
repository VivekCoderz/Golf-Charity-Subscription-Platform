import { useState } from 'react';
import { Link } from 'react-router-dom';

const ScoreEntry = () => {
  const [scores, setScores] = useState({
    score1: '', score2: '', score3: '', score4: '', score5: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setScores({ ...scores, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Scores Submitted:", scores);
    setSubmitted(true);

    // Reset form after submission
    setTimeout(() => {
      setScores({ score1: '', score2: '', score3: '', score4: '', score5: '' });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-6">
      <div className="max-w-2xl mx-auto">
        <Link to="/dashboard" className="text-indigo-400 mb-8 inline-block hover:text-indigo-300">← Back to Dashboard</Link>

        <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-10">
          <h1 className="text-3xl font-semibold text-white text-center mb-2">Enter Your Latest Scores</h1>
          <p className="text-slate-400 text-center mb-10">Submit your last 5 Stableford scores</p>

          {submitted && (
            <div className="bg-emerald-500/10 border border-emerald-500 text-emerald-400 p-4 rounded-2xl mb-8 text-center">
              Scores submitted successfully! 🎉
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-5 gap-6">
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={num} className="text-center">
                  <label className="block text-slate-400 text-sm mb-3">Round {num}</label>
                  <input
                    type="number"
                    name={`score${num}`}
                    value={scores[`score${num}`]}
                    onChange={handleChange}
                    min="1"
                    max="45"
                    placeholder="32"
                    className="w-full text-center text-5xl font-bold bg-slate-800 border border-slate-700 rounded-3xl py-8 focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold rounded-3xl text-xl hover:scale-105 transition-all mt-6"
            >
              Submit Scores
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ScoreEntry;