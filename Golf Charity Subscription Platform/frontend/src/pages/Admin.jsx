import axios from 'axios';
import { useState, useEffect } from 'react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDonated: 0,
    currentPrizePool: 0,
    activeSubscribers: 0
  });

  // Fetch all users when admin page loads
  useEffect(() => {
    fetchUsers();
    fetchStats();
  }, []);

  const fetchUsers = async () => {
    console.log("run")
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError("Please login as admin");
        return;
      }

      const res = await axios.get('/api/auth/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log("->",res)
      setUsers(res.data.users || []);
    } catch (err) {
      setError("Failed to load users");
      console.error(err);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/auth/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setStats(res.data.stats || {});
    } catch (err) {
      console.error("Failed to load stats");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-semibold text-white">Admin Dashboard</h1>
            <p className="text-indigo-300 mt-2">Real-time platform management</p>
          </div>
          <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-medium transition-all">
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-10 border-b border-slate-700 pb-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'users', label: 'Users' },
            { id: 'draws', label: 'Draws' },
            { id: 'charities', label: 'Charities' },
            { id: 'winners', label: 'Winners' },
            { id: 'reports', label: 'Reports' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-3 rounded-2xl font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8 min-h-[650px]">

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-8">Platform Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-slate-800 rounded-3xl p-8 text-center">
                  <p className="text-slate-400">Total Users</p>
                  <p className="text-5xl font-bold text-white mt-4">{stats.totalUsers}</p>
                </div>
                <div className="bg-slate-800 rounded-3xl p-8 text-center">
                  <p className="text-slate-400">Total Donated</p>
                  <p className="text-5xl font-bold text-emerald-400 mt-4">₹{(stats.totalDonated / 100000).toFixed(1)}L</p>
                </div>
                <div className="bg-slate-800 rounded-3xl p-8 text-center">
                  <p className="text-slate-400">Current Prize Pool</p>
                  <p className="text-5xl font-bold text-amber-400 mt-4">₹{(stats.currentPrizePool / 1000).toFixed(0)}K</p>
                </div>
                <div className="bg-slate-800 rounded-3xl p-8 text-center">
                  <p className="text-slate-400">Active Subscribers</p>
                  <p className="text-5xl font-bold text-white mt-4">{stats.activeSubscribers}</p>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab - Real Dynamic Data */}
          {activeTab === 'users' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">All Users ({users.length})</h2>
              
              {loading ? (
                <p className="text-center text-white">Loading users...</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="pb-4 text-slate-400">Name</th>
                        <th className="pb-4 text-slate-400">Email</th>
                        <th className="pb-4 text-slate-400">Roll No</th>
                        <th className="pb-4 text-slate-400">Plan</th>
                        <th className="pb-4 text-slate-400">Status</th>
                        <th className="pb-4 text-slate-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-300">
                      {users.map(user => (
                        <tr key={user._id || user.id} className="border-b border-slate-700 hover:bg-slate-800/50 transition-colors">
                          <td className="py-5 font-medium">{user.fullName}</td>
                          <td className="py-5">{user.email}</td>
                          <td className="py-5">{user.rollNo}</td>
                          <td className="py-5">{user.plan || 'Monthly'}</td>
                          <td className="py-5">
                            <span className={`px-4 py-1 rounded-full text-xs ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'} text-white`}>
                              {user.status || 'Active'}
                            </span>
                          </td>
                          <td className="py-5">
                            <button className="text-indigo-400 hover:text-indigo-300 mr-4">Edit</button>
                            <button className="text-red-400 hover:text-red-500">Suspend</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Draws Tab */}
          {activeTab === 'draws' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-semibold text-white">Monthly Draws</h2>
                <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-medium">
                  Run New Draw Now
                </button>
              </div>
              <p className="text-slate-400 text-lg">Next Draw: 5 April 2026 | Prize Pool: ₹2,45,000</p>
            </div>
          )}

          {/* Charities Tab */}
          {activeTab === 'charities' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">Manage Charities</h2>
              <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl mb-6">
                + Add New Charity
              </button>
              <p className="text-slate-400">Kids Golf Foundation • Women in Golf India • Green Fairways Trust</p>
            </div>
          )}

          {/* Winners Tab */}
          {activeTab === 'winners' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-6">Winners Verification</h2>
              <p className="text-slate-400">No pending winner verifications at the moment.</p>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === 'reports' && (
            <div>
              <h2 className="text-2xl font-semibold text-white mb-8">Platform Reports</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-800 rounded-3xl p-8">
                  <p className="text-slate-400">Total Revenue This Month</p>
                  <p className="text-5xl font-bold text-white mt-4">₹4,89,000</p>
                </div>
                <div className="bg-slate-800 rounded-3xl p-8">
                  <p className="text-slate-400">Total Charity Donated</p>
                  <p className="text-5xl font-bold text-emerald-400 mt-4">₹87,45,200</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;