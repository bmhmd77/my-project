import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    setIsLoggedIn(!!token);
    if (userData) { try { setUser(JSON.parse(userData)); } catch { setUser(null); } }
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    setMobileOpen(false);
    navigate('/');
  };

  const isActive = (p) => location.pathname === p;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'glass border-b border-emerald-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-emerald-500 rounded-xl rotate-45 group-hover:rotate-[55deg] transition-transform duration-500" />
              <div className="absolute inset-1 bg-slate-950 rounded-lg rotate-45" />
              <span className="absolute inset-0 flex items-center justify-center text-emerald-400 font-black text-sm">S</span>
            </div>
            <div className="font-['Space_Grotesk',sans-serif]">
              <span className="text-white font-bold text-lg tracking-tight">SOUQ</span>
              <span className="text-emerald-400 font-black text-lg">.VERSE</span>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <div className="hidden md:flex items-center gap-1">
            {[['/', 'Accueil'], ['/marketplace', 'Le Marché']].map(([path, label]) => (
              <Link key={path} to={path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(path)
                    ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                    : 'text-slate-400 hover:text-emerald-300 hover:bg-white/5'
                }`}>
                {label}
              </Link>
            ))}
          </div>

          {/* ── Desktop Right ── */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                {user && (
                  <div className="flex items-center gap-2 px-3 py-1.5 glass rounded-xl border border-white/5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-xs font-bold text-white">
                      {user.name?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-sm text-slate-300 font-medium">{user.name}</span>
                    <span className="text-xs text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md capitalize">{user.role}</span>
                  </div>
                )}
                <Link to="/dashboard"
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive('/dashboard') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}>
                  Mon Espace
                </Link>
                <button onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all border border-transparent hover:border-red-500/20">
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                  Se Connecter
                </Link>
                <Link to="/register" className="btn-neon px-5 py-2 text-sm">
                  Rejoindre
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile Toggle ── */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/5 animate-slide-down px-4 py-4 space-y-2">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm text-slate-300 hover:text-emerald-400 hover:bg-white/5 rounded-lg transition-all">Accueil</Link>
          <Link to="/marketplace" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm text-slate-300 hover:text-emerald-400 hover:bg-white/5 rounded-lg transition-all">Le Marché</Link>
          <div className="border-t border-white/5 my-2" />
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm text-slate-300 hover:text-emerald-400 hover:bg-white/5 rounded-lg transition-all">Mon Espace</Link>
              <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-all">Déconnexion</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 rounded-lg transition-all">Se Connecter</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 text-sm text-center btn-neon">Rejoindre</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
