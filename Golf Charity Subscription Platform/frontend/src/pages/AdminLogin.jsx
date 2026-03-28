import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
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
      const response = await axios.post('/api/auth/admin/login', {
        email,
        password
      });

      // Save token
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', 'admin'); // Optional: to identify admin

      alert("Welcome Admin!");
      navigate('/admin');

    } catch (err) {
      setError(err.response?.data?.message || "Invalid admin credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 flex items-center justify-center p-6">
      <div className="bg-slate-900/90 backdrop-blur-xl border border-indigo-800/30 rounded-3xl shadow-2xl w-full max-w-md p-10">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl flex items-center justify-center mb-5 shadow-lg">
            <span className="text-4xl">⚙️</span>
          </div>
          <h1 className="text-3xl font-semibold text-white">BirdieFund</h1>
          <p className="text-red-400 font-medium mt-1">ADMIN PANEL</p>
        </div>

        <h2 className="text-2xl font-medium text-white text-center mb-2">Admin Access</h2>
        <p className="text-slate-400 text-center mb-8">Secure login for platform administrators</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-2xl text-sm text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-slate-300 text-sm mb-2">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@birdiefund.com"
              className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-3xl focus:border-red-500 text-white placeholder-slate-400"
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
                className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-3xl focus:border-red-500 text-white placeholder-slate-400"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-red-400 hover:text-red-300"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 disabled:opacity-70 text-white font-semibold rounded-3xl transition-all text-lg shadow-lg shadow-red-500/30"
          >
            {loading ? "Signing In..." : "Login as Admin"}
          </button>
        </form>

        <div className="text-center mt-8">
          <p className="text-slate-400 text-sm">
            Not an admin?{' '}
            <a href="/login" className="text-indigo-400 hover:text-indigo-300">
              Go to User Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;