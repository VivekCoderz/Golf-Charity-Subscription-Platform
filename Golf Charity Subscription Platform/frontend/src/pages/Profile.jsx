import axios from 'axios';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [student, setStudent] = useState(null);
  const [formData, setFormData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch Profile on mount
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError("Please login first");
        return;
      }

      const res = await axios.get('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setStudent(res.data.student);
      setFormData(res.data.student);
    } catch (err) {
      setError("Failed to load profile. Please login again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put('/api/auth/profile', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setStudent(res.data.student);
      setSuccess("Profile updated successfully!");
      setIsEditing(false);

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError("Failed to update profile");
    }
  };

  if (loading) return <div className="text-center text-white mt-20 text-xl">Loading your profile...</div>;
  if (error) return <div className="text-red-400 text-center mt-20">{error}</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-semibold text-white">My Profile</h1>
            <p className="text-indigo-300 mt-2">Your golf journey • Your impact</p>
          </div>
          <button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-medium transition-all flex items-center gap-2"
          >
            {isEditing ? "💾 Save Changes" : "✏️ Edit Profile"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Profile Card */}
          <div className="lg:col-span-4">
            <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8 text-center sticky top-8">
              <div className="w-40 h-40 mx-auto bg-gradient-to-br from-indigo-500 to-violet-500 rounded-3xl flex items-center justify-center text-8xl shadow-xl mb-6">
                👨‍🎓
              </div>
              
              <h2 className="text-3xl font-semibold text-white mb-1">
                {isEditing ? (
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName || ''}
                    onChange={handleChange}
                    className="bg-transparent text-center border-b border-indigo-400 w-full focus:outline-none"
                  />
                ) : student.fullName}
              </h2>
              <p className="text-indigo-400 font-medium">{student.rollNo}</p>

              <div className="mt-10 space-y-6 text-left">
                <div>
                  <p className="text-slate-400 text-sm">Branch</p>
                  <p className="text-white">{student.branch}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Year</p>
                  <p className="text-white">{student.year}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">CGPA</p>
                  <p className="text-emerald-400 font-semibold">{student.cgpa}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            
            {success && (
              <div className="bg-green-500/10 border border-green-500 text-green-400 p-4 rounded-2xl">
                {success}
              </div>
            )}

            {/* About Me */}
            <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">About Me</h3>
              {isEditing ? (
                <textarea
                  name="about"
                  value={formData.about || ''}
                  onChange={handleChange}
                  className="w-full h-40 px-5 py-4 bg-slate-800 border border-slate-700 rounded-2xl text-white resize-y"
                />
              ) : (
                <p className="text-slate-300 leading-relaxed">{student.about}</p>
              )}
            </div>

            {/* Skills */}
            <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">My Skills</h3>
              <div className="flex flex-wrap gap-3">
                {student.skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-6 py-2.5 bg-indigo-950 text-indigo-300 rounded-2xl text-sm font-medium border border-indigo-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact & Links */}
            <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8">
              <h3 className="text-xl font-semibold text-white mb-6">Contact & Professional Links</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <p className="text-slate-400 text-sm">Email</p>
                    <p className="text-white break-all">{student.email}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">📱</span>
                  <div>
                    <p className="text-slate-400 text-sm">Phone</p>
                    <p className="text-white">{student.phone}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">🔗</span>
                  <div>
                    <p className="text-slate-400 text-sm">LinkedIn</p>
                    <a href={student.linkedin} target="_blank" className="text-indigo-400 hover:underline">
                      linkedin.com/in/viveksharma
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-2xl">💻</span>
                  <div>
                    <p className="text-slate-400 text-sm">GitHub</p>
                    <a href={student.github} target="_blank" className="text-indigo-400 hover:underline">
                      github.com/viveksharma
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Section */}
            <div className="bg-slate-900/90 border border-indigo-800/30 rounded-3xl p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Resume</h3>
              <div className="border-2 border-dashed border-indigo-700 rounded-3xl p-12 text-center">
                <p className="text-4xl mb-4">📄</p>
                <p className="text-white font-medium text-lg">Upload your latest resume</p>
                <p className="text-slate-400 mt-2">PDF format • Max 5MB</p>
                <button className="mt-8 px-10 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-medium">
                  Choose Resume File
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Motivational Footer */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 italic text-lg">
            "Success belongs to those who prepare in peace and perform with confidence."
          </p>
          <p className="text-indigo-400 text-sm mt-2">- BirdieFund</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;