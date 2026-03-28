import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/auth/login', {
        email,
        password
      });
      console.log(response)
      // Save JWT token
      localStorage.setItem('token', response.data.token);

      alert(`Welcome back, ${response.data.student.fullName}!`);
      navigate('/dashboard');

    } catch (err) {
      const errorMsg = err.response?.data?.message || "Invalid email or password";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 flex items-center justify-center p-6">
      <div className="bg-slate-900/90 backdrop-blur-xl border border-indigo-800/30 rounded-3xl shadow-2xl w-full max-w-md p-10">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-3xl flex items-center justify-center mb-5 shadow-lg">
            <span className="text-4xl">🪶</span>
          </div>
          <h1 className="text-3xl font-semibold text-white">BirdieFund</h1>
          <p className="text-slate-400 mt-1">Play • Win • Give Back</p>
        </div>

        <h2 className="text-2xl font-medium text-white text-center mb-2">Welcome Back!</h2>
        <p className="text-slate-400 text-center mb-8">Ready to enter scores and win prizes?</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 p-3 rounded-2xl text-sm text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-slate-300 text-sm mb-2">University Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="yourname@university.edu.in"
              className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-3xl focus:border-indigo-500 text-white placeholder-slate-400"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-3xl focus:border-indigo-500 text-white placeholder-slate-400"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-300"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-70 text-white font-semibold rounded-3xl transition-all text-lg shadow-lg shadow-indigo-500/30"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-slate-400 mt-8">
          New to BirdieFund?{' '}
          <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Create your account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;