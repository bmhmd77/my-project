import { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const API_BASE = 'http://localhost:8000';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [myProducts, setMyProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', category_id: '', description: '', whatsapp_number: '', image: null });
  const [preview, setPreview] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const formRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, productsRes, catsRes] = await Promise.all([
          api.get('/me'),
          api.get('/products'),
          api.get('/categories')
        ]);
        const u = userRes.data.user;
        setUser(u);
        const allProducts = productsRes.data.data || [];
        setMyProducts(allProducts.filter(p => p.seller_id === u.id));
        setCategories(catsRes.data.data || []);
      } catch {
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  // Form Handlers
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) setFormErrors({ ...formErrors, [e.target.name]: null });
  };
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) { setForm({ ...form, image: file }); setPreview(URL.createObjectURL(file)); }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormErrors({}); setSuccessMsg(''); setSubmitting(true);
    const data = new FormData();
    data.append('name', form.name);
    data.append('price', form.price);
    data.append('category_id', form.category_id);
    data.append('description', form.description);
    data.append('whatsapp_number', form.whatsapp_number);
    if (form.image) data.append('image', form.image);
    try {
      const r = await api.post('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMyProducts([r.data.data, ...myProducts]);
      setForm({ name: '', price: '', category_id: '', description: '', whatsapp_number: '', image: null });
      setPreview(null); setShowForm(false);
      setSuccessMsg('Annonce publiée avec succès !');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      if (err.response?.data?.errors) setFormErrors(err.response.data.errors);
    } finally { setSubmitting(false); }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
      </div>
    );
  }

  const stats = [
    { label: 'Annonces Actives', value: myProducts.length, icon: '📦', color: 'emerald' },
    { label: 'Vues Totales', value: myProducts.length * 47, icon: '👁️', color: 'cyan' },
    { label: 'Contacts WhatsApp', value: myProducts.length * 12, icon: '💬', color: 'violet' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-16 relative">

      {/* ═══════════════ HEADER ═══════════════ */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute top-0 right-1/4 w-80 h-60 bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-4xl font-black text-white shadow-[0_10px_30px_rgba(16,185,129,0.3)] rotate-3 hover:rotate-0 transition-transform duration-300">
                {user?.name?.[0]?.toUpperCase() || '?'}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-slate-950 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            </div>
            {/* Info */}
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-black text-white font-['Space_Grotesk',sans-serif]">
                Mon Espace (مكان خاص بك)
              </h1>
              <p className="text-slate-500 text-base mt-2">
                Bienvenue, <strong className="text-emerald-400">{user?.name}</strong>
              </p>
            </div>
            <button onClick={() => { setShowForm(!showForm); setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }), 100); }}
              className={`px-8 py-4 rounded-xl font-bold text-sm transition-all shadow-lg ${
                showForm
                  ? 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20'
                  : 'btn-neon shadow-emerald-500/30'
              }`}>
              {showForm ? '✕ Annuler' : '+ Ajouter un Produit'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        
        {/* ═══════════════ SUCCESS MESSAGE ═══════════════ */}
        {successMsg && (
          <div className="mb-8 glass-emerald rounded-2xl px-6 py-4 flex items-center gap-4 animate-slide-in-right shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <span className="text-emerald-400 text-2xl">✅</span>
            <span className="text-emerald-300 font-bold text-sm">{successMsg}</span>
          </div>
        )}

        {/* ═══════════════ ADD PRODUCT MODAL/FORM ═══════════════ */}
        {showForm && (
          <div ref={formRef} className="mb-12 glass neon-border rounded-3xl p-8 sm:p-10 animate-fade-in-up relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]" />
            <h2 className="text-2xl font-black text-white mb-8 font-['Space_Grotesk',sans-serif] flex items-center gap-3">
              <span className="text-emerald-400">⚡</span> Nouvelle Annonce
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Titre du Produit</label>
                  <input name="name" value={form.name} onChange={handleChange} required className="input-dark w-full px-5 py-4 rounded-xl font-medium" placeholder="Ex: iPhone 14 Pro Max" />
                  {formErrors.name && <p className="mt-1.5 text-xs font-semibold text-red-400">{formErrors.name[0]}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Prix (MAD)</label>
                  <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required className="input-dark w-full px-5 py-4 rounded-xl font-medium" placeholder="Ex: 5000" />
                  {formErrors.price && <p className="mt-1.5 text-xs font-semibold text-red-400">{formErrors.price[0]}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Catégorie</label>
                  <select name="category_id" value={form.category_id} onChange={handleChange} required className="input-dark w-full px-5 py-4 rounded-xl font-medium appearance-none">
                    <option value="">Sélectionner une catégorie</option>
                    <option value="1">Électronique</option>
                    <option value="2">Véhicules</option>
                    <option value="3">Immobilier</option>
                    <option value="4">Mode & Vêtements</option>
                    <option value="5">Maison & Jardin</option>
                    <option value="6">Services</option>
                    <option value="7">Emploi</option>
                    <option value="8">Loisirs</option>
                    <option value="9">Beauté & Bien-être</option>
                    <option value="10">Artisanat</option>
                  </select>
                  {formErrors.category_id && <p className="mt-1.5 text-xs font-semibold text-red-400">{formErrors.category_id[0]}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Numéro WhatsApp</label>
                  <input name="whatsapp_number" value={form.whatsapp_number} onChange={handleChange} required className="input-dark w-full px-5 py-4 rounded-xl font-medium" placeholder="Ex: +212 600 000 000" />
                  {formErrors.whatsapp_number && <p className="mt-1.5 text-xs font-semibold text-red-400">{formErrors.whatsapp_number[0]}</p>}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Description</label>
                <textarea name="description" rows="4" value={form.description} onChange={handleChange} required className="input-dark w-full px-5 py-4 rounded-xl font-medium" placeholder="Décrivez votre produit en détail..." />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Photo du Produit</label>
                <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/15 rounded-2xl cursor-pointer hover:border-emerald-500/60 hover:bg-emerald-500/5 transition-all group">
                  {preview ? (
                    <img src={preview} alt="Preview" className="h-full w-full object-cover rounded-2xl p-1" />
                  ) : (
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                        <span className="text-2xl">📸</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-400 group-hover:text-emerald-400 transition-colors">Cliquez pour ajouter une photo</span>
                    </div>
                  )}
                  <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                </label>
              </div>

              <button type="submit" disabled={submitting} className="w-full btn-neon py-4 text-base tracking-wide shadow-lg disabled:opacity-50 mt-4">
                {submitting ? 'Publication en cours...' : 'Publier l\'annonce'}
              </button>
            </form>
          </div>
        )}

        {/* ═══════════════ STATS ═══════════════ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {stats.map((s, i) => (
            <div key={i} className="glass neon-border rounded-3xl p-8 card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-2xl shadow-inner">
                  {s.icon}
                </div>
                <span className={`text-xs font-black px-3 py-1.5 rounded-lg border ${
                  s.color === 'emerald' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' :
                  s.color === 'cyan'    ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' :
                                          'text-violet-400 bg-violet-500/10 border-violet-500/20'
                }`}>
                  Live
                </span>
              </div>
              <div className="text-4xl font-black text-white font-['Space_Grotesk',sans-serif] tracking-tight">{s.value}</div>
              <div className="text-xs text-slate-500 mt-2 uppercase tracking-widest font-bold">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ═══════════════ MY LISTINGS ═══════════════ */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-white font-['Space_Grotesk',sans-serif]">
            Mes Annonces
          </h2>
          <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 px-4 py-1.5 rounded-xl border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
            {myProducts.length} articles
          </span>
        </div>

        {myProducts.length === 0 ? (
          <div className="glass neon-border rounded-3xl p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 dot-bg opacity-30" />
            <div className="relative z-10">
              <span className="text-6xl block mb-6 animate-float">🚀</span>
              <p className="text-white text-2xl font-black mb-3 font-['Space_Grotesk',sans-serif]">Aucune annonce pour le moment</p>
              <p className="text-slate-500 text-base mb-8">Commencez à vendre en publiant votre premier produit.</p>
              <button onClick={() => { setShowForm(true); setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }), 100); }} 
                className="btn-neon px-10 py-4 text-sm inline-block shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                Créer ma première annonce →
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {myProducts.map((p, idx) => (
              <div key={p.id}
                className="glass neon-border rounded-2xl overflow-hidden card-hover animate-card-appear opacity-0 flex flex-col"
                style={{ animationDelay: `${idx * 0.08}s`, animationFillMode: 'forwards' }}>
                {/* Image */}
                <div className="h-48 bg-slate-900 overflow-hidden relative">
                  {p.image_path ? (
                    <img src={`${API_BASE}/storage/${p.image_path}`} alt={p.name}
                      className="w-full h-48 object-cover object-center" />
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                      <span className="text-5xl opacity-20">📦</span>
                    </div>
                  )}
                  {/* Status Badge */}
                  <div className="absolute top-3 left-3 text-xs font-black uppercase tracking-wide px-3 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg backdrop-blur-md border border-emerald-500/30 shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                    En Ligne
                  </div>
                </div>
                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-white line-clamp-1 mb-1">{p.name}</h3>
                  {p.category && (
                    <span className="text-xs font-medium text-slate-400 mb-4 inline-block">{p.category.name}</span>
                  )}
                  <div className="mt-auto pt-4 border-t border-white/5 text-xl font-black text-emerald-400 font-['Space_Grotesk',sans-serif]">
                    {parseFloat(p.price).toLocaleString()} <span className="text-xs text-slate-500 font-normal">MAD</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;
