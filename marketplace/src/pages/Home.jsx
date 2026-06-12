import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const STATS = [
  { label: 'Vendeurs Actifs', end: 2480, icon: '⚡' },
  { label: 'Échanges Vérifiés', end: 18750, icon: '🔒' },
  { label: 'Régions Couvertes', end: 12, icon: '🌍' },
];

const TRENDING = [
  { name: 'Babouches Artisanales', cat: 'Artisanat', price: '180 MAD', emoji: '👟' },
  { name: 'iPhone 14 Pro', cat: 'Électronique', price: '6,200 MAD', emoji: '📱' },
  { name: 'Riad Marrakech', cat: 'Immobilier', price: '1.2M MAD', emoji: '🏠' },
  { name: 'Dacia Logan 2021', cat: 'Véhicules', price: '95,000 MAD', emoji: '🚗' },
  { name: 'Coffret Huile d\'Argan', cat: 'Beauté', price: '250 MAD', emoji: '🧴' },
  { name: 'MacBook Air M2', cat: 'Électronique', price: '11,500 MAD', emoji: '💻' },
];

function AnimatedCounter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return <span>{count.toLocaleString()}</span>;
}

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/marketplace', { replace: true });
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-950 overflow-hidden">

      {/* ════════════════════════ HERO ════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        {/* Background layers */}
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[120px] animate-float" />
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] animate-float-slow" />
          <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-cyan-500/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s' }} />
        </div>

        <div className="relative max-w-6xl mx-auto text-center z-10">
          {/* Badge */}
          <div className="animate-fade-in-up opacity-0 mb-8">
            <span className="inline-flex items-center gap-2.5 px-5 py-2.5 glass-emerald rounded-full text-sm font-medium text-emerald-300">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              🇲🇦 Le Marché Next-Gen du Maroc
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="animate-fade-in-up opacity-0 delay-200 text-5xl sm:text-7xl lg:text-[5.5rem] font-black text-white leading-[1.05] mb-6 tracking-tight font-['Space_Grotesk',sans-serif]">
            <span className="block">Votre SOUQ Digital</span>
            <span className="text-shimmer">vous attend</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up opacity-0 delay-400 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Des produits frais de Safi à l'artisanat de Fès — découvrez, vendez et 
            connectez-vous avec des vendeurs dans tout le royaume. Instantané. Vérifié. Direct.
          </p>

          {/* CTA Row */}
          <div className="animate-fade-in-up opacity-0 delay-500 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register"
              className="group btn-neon px-10 py-4 text-lg flex items-center justify-center gap-2 animate-glow-pulse">
              Découvrir le Marketplace
              <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link to="/login"
              className="px-10 py-4 glass text-white font-semibold rounded-xl hover:bg-white/10 hover:border-emerald-500/30 transition-all text-lg">
              Se Connecter
            </Link>
          </div>

          {/* Live Stats Counter */}
          <div className="animate-fade-in-up opacity-0 delay-700 mt-20 grid grid-cols-3 gap-6 max-w-xl mx-auto">
            {STATS.map((s, i) => (
              <div key={i} className="glass rounded-2xl px-4 py-5 text-center card-hover">
                <span className="text-lg block mb-1">{s.icon}</span>
                <div className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk',sans-serif]">
                  <AnimatedCounter end={s.end} />
                  <span className="text-emerald-400">+</span>
                </div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ TRENDING PREVIEW ════════════════ */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 dot-bg opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Tendances du Moment</span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-3 font-['Space_Grotesk',sans-serif]">
              Les Nouveautés sur <span className="text-shimmer">SOUQ.VERSE</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {TRENDING.map((item, i) => (
              <div key={i}
                className="glass neon-border rounded-2xl p-5 sm:p-6 card-hover animate-card-appear opacity-0"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'forwards' }}>
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="text-white font-bold text-sm sm:text-base line-clamp-1">{item.name}</h3>
                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md mt-2 inline-block">{item.cat}</span>
                <div className="text-white font-black text-lg sm:text-xl mt-3 font-['Space_Grotesk',sans-serif]">{item.price}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/register" className="text-emerald-400 hover:text-emerald-300 text-sm font-semibold inline-flex items-center gap-2 group transition-colors">
              Rejoignez-nous pour explorer toutes les annonces
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════ FEATURES ════════════════════════ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Pourquoi SOUQ.VERSE</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 font-['Space_Grotesk',sans-serif]">Conçu Différemment</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '⚡', t: 'Annonce Instantanée', d: 'Prenez une photo, fixez votre prix, publiez. Votre annonce est en ligne en moins de 10 secondes.' },
              { icon: '💬', t: 'Contact WhatsApp Direct', d: 'Pas d\'intermédiaires, pas de délais. Les acheteurs vous contactent directement sur WhatsApp.' },
              { icon: '🛡️', t: 'Membres Uniquement', d: 'Une communauté de confiance. Seuls les membres vérifiés peuvent parcourir et effectuer des transactions.' },
            ].map((f, i) => (
              <div key={i} className="glass neon-border rounded-2xl p-8 card-hover group">
                <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform duration-300">{f.icon}</span>
                <h3 className="text-xl font-bold text-white mb-3">{f.t}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ CTA ═════════════════════════════ */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="relative glass neon-border rounded-3xl p-10 sm:p-16 text-center overflow-hidden scan-overlay">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-60 h-40 bg-emerald-500/20 blur-[80px] rounded-full" />
            <div className="relative">
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-6 font-['Space_Grotesk',sans-serif]">
                Prêt à <span className="text-shimmer">Commencer ?</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-lg mx-auto">
                Rejoignez des milliers de Marocains qui achètent et vendent déjà sur la plateforme.
              </p>
              <Link to="/register" className="btn-neon px-12 py-4 text-lg inline-block">
                Créer Votre Compte →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ FOOTER ══════════════════════════ */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="font-['Space_Grotesk',sans-serif] mb-2">
            <span className="text-white font-bold text-lg">SOUQ</span>
            <span className="text-emerald-400 font-black text-lg">.VERSE</span>
          </div>
          <p className="text-xs text-slate-600">© 2026 SOUQ.VERSE — Tous droits réservés · Maroc 🇲🇦</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
