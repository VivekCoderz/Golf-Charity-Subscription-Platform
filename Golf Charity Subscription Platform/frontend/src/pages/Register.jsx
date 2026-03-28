import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    branch: '',
    year: '',
    rollNo: '',
    phone: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('/api/auth/register', formData);

      setSuccess("Registration successful! Redirecting to login...");
      
      // Redirect to login after success
      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (err) {
      const errorMsg = err.response?.data?.message || "Registration failed. Please try again.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 flex items-center justify-center p-6">
      <div className="bg-slate-900/90 backdrop-blur-xl border border-indigo-800/30 rounded-3xl shadow-2xl w-full max-w-lg p-10">
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-3xl flex items-center justify-center mb-5 shadow-lg">
            <span className="text-4xl">🪶</span>
          </div>
          <h1 className="text-3xl font-semibold text-white">BirdieFund</h1>
          <p className="text-slate-400 mt-1">Play • Win • Give Back</p>
        </div>

        <h2 className="text-2xl font-medium text-center mb-2">Start Your Journey</h2>
        <p className="text-slate-400 text-center mb-8">Every great round starts with one step</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 p-3 rounded-2xl text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500 text-green-400 p-3 rounded-2xl text-sm">
              {success}
            </div>
          )}

          <div>
            <label className="block text-slate-300 text-sm mb-2">Full Name</label>
            <input 
              type="text" 
              name="fullName" 
              value={formData.fullName} 
              onChange={handleChange}
              className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl focus:border-indigo-500 text-white" 
              required 
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm mb-2">University Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange}
              className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl focus:border-indigo-500 text-white" 
              required 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Branch</label>
              <select 
                name="branch" 
                value={formData.branch} 
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl focus:border-indigo-500 text-white" 
                required
              >
                <option value="">Select Branch</option>
                <option value="CSE">Computer Science</option>
                <option value="IT">Information Technology</option>
                <option value="ECE">Electronics & Communication</option>
                <option value="ME">Mechanical</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 text-sm mb-2">Year</label>
              <select 
                name="year" 
                value={formData.year} 
                onChange={handleChange}
                className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl focus:border-indigo-500 text-white" 
                required
              >
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 text-sm mb-2">Roll Number</label>
            <input 
              type="text" 
              name="rollNo" 
              value={formData.rollNo} 
              onChange={handleChange}
              className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl focus:border-indigo-500 text-white" 
              required 
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm mb-2">Password</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange}
              className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl focus:border-indigo-500 text-white" 
              required 
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm mb-2">Confirm Password</label>
            <input 
              type="password" 
              name="confirmPassword" 
              value={formData.confirmPassword} 
              onChange={handleChange}
              className="w-full px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl focus:border-indigo-500 text-white" 
              required 
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 disabled:opacity-70 text-white font-semibold rounded-3xl mt-4 transition-all"
          >
            {loading ? "Creating Account..." : "Create My Account"}
          </button>
        </form>

        <p className="text-center text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;