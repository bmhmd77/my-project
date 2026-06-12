import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '', role: 'customer' });
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setErrors({}); setGlobalError(''); setLoading(true);
    try {
      const res = await api.post('/register', form);
      localStorage.setItem('token', res.data.authorization.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/marketplace');
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      else setGlobalError(err.response?.data?.message || 'Registration failed.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 pt-20 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-40 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-lg relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block font-['Space_Grotesk',sans-serif]">
            <span className="text-white font-bold text-2xl">SOUQ</span>
            <span className="text-emerald-400 font-black text-2xl">.VERSE</span>
          </Link>
          <p className="text-slate-500 mt-2 text-sm">Create your account</p>
        </div>

        <div className="glass neon-border rounded-2xl p-8">
          {globalError && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">{globalError}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Full Name</label>
              <input name="name" type="text" required value={form.name} onChange={handleChange}
                className="input-dark w-full px-4 py-3 rounded-xl" placeholder="Ahmed Benali" />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name[0]}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Email</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange}
                className="input-dark w-full px-4 py-3 rounded-xl" placeholder="you@example.com" />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email[0]}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Password</label>
              <input name="password" type="password" required value={form.password} onChange={handleChange}
                className="input-dark w-full px-4 py-3 rounded-xl" placeholder="••••••••" />
              {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password[0]}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Confirm Password</label>
              <input name="password_confirmation" type="password" required value={form.password_confirmation} onChange={handleChange}
                className="input-dark w-full px-4 py-3 rounded-xl" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">I want to</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setForm({ ...form, role: 'customer' })}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    form.role === 'customer'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300 shadow-lg shadow-emerald-500/10'
                      : 'border-white/10 bg-white/5 text-slate-500 hover:border-white/20'
                  }`}>
                  <span className="text-2xl block mb-1">🛒</span>
                  <span className="text-sm font-medium">Buy</span>
                </button>
                <button type="button" onClick={() => setForm({ ...form, role: 'seller' })}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    form.role === 'seller'
                      ? 'border-orange-500 bg-orange-500/10 text-orange-300 shadow-lg shadow-orange-500/10'
                      : 'border-white/10 bg-white/5 text-slate-500 hover:border-white/20'
                  }`}>
                  <span className="text-2xl block mb-1">🏪</span>
                  <span className="text-sm font-medium">Sell</span>
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full btn-neon py-3.5 text-sm disabled:opacity-50">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          <p className="text-center text-slate-500 text-sm mt-6">
            Already have an account? <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
