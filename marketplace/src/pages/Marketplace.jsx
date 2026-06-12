import { useState, useEffect } from 'react';
import api from '../api/axios';

const API_BASE = 'http://localhost:8000';

const CAT_ICONS = {
  'Électronique': '📱', 'Véhicules': '🚗', 'Immobilier': '🏠',
  'Mode & Vêtements': '👗', 'Maison & Jardin': '🏡', 'Services': '🔧',
  'Emploi': '💼', 'Loisirs': '⚽', 'Beauté & Bien-être': '💄', 'Artisanat': '🧶',
};

function Marketplace() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [quickView, setQuickView] = useState(null);

  useEffect(() => { fetchProducts(); fetchCategories(); }, []);

  const fetchProducts = async () => {
    try { const r = await api.get('/products'); setProducts(r.data.data); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };
  const fetchCategories = async () => {
    try { const r = await api.get('/categories'); setCategories(r.data.data); }
    catch (e) { console.error(e); }
  };

  const filtered = activeCategory === 'all' ? products : products.filter(p => p.category?.id === parseInt(activeCategory));

  return (
    <div className="min-h-screen bg-slate-950 pt-16">

      {/* ═══════════════ HEADER ═══════════════ */}
      <div className="relative overflow-hidden mb-8">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute top-0 left-1/3 w-96 h-60 bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-black text-white font-['Space_Grotesk',sans-serif]">
            <span className="text-emerald-400">⬡</span> Le Marché
          </h1>
          <p className="text-slate-400 mt-3 text-lg">Découvrez tous les produits disponibles sur SOUQ.VERSE</p>
        </div>
      </div>

      {/* ═══════════════ CATEGORY EXPLORER ═══════════════ */}
      <div className="max-w-7xl mx-auto px-4 mb-10">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
          <button onClick={() => setActiveCategory('all')}
            className={`shrink-0 px-6 py-3 rounded-2xl text-sm font-bold transition-all flex items-center gap-2 ${
              activeCategory === 'all'
                ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] scale-105'
                : 'glass text-slate-400 hover:text-white hover:bg-white/10'
            }`}>
            <span>🌍</span> Tous
          </button>
          {categories.map(c => (
            <button key={c.id} onClick={() => setActiveCategory(String(c.id))}
              className={`shrink-0 px-6 py-3 rounded-2xl text-sm font-bold transition-all flex items-center gap-2 ${
                activeCategory === String(c.id)
                  ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] scale-105'
                  : 'glass text-slate-400 hover:text-white hover:bg-white/10'
              }`}>
              <span>{CAT_ICONS[c.name] || '📦'}</span>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════════ PRODUCT GRID ═══════════════ */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white font-['Space_Grotesk',sans-serif]">
            Annonces Récentes
          </h2>
          <span className="text-sm font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
            {filtered.length} produits trouvés
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-32">
            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-32 glass rounded-3xl neon-border">
            <span className="text-6xl block mb-6 animate-float">📭</span>
            <p className="text-slate-400 text-xl font-bold">Aucun produit trouvé</p>
            <p className="text-slate-500 text-sm mt-2">Essayez de sélectionner une autre catégorie.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p, idx) => (
              <div key={p.id}
                className="group glass neon-border rounded-2xl overflow-hidden card-hover animate-card-appear opacity-0 flex flex-col"
                style={{ animationDelay: `${idx * 0.05}s`, animationFillMode: 'forwards' }}>

                {/* Image */}
                <div className="relative h-60 bg-slate-900 overflow-hidden">
                  {p.image_path ? (
                    <img src={`${API_BASE}/storage/${p.image_path}`} alt={p.name}
                      className="w-full h-60 object-cover object-center group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950">
                      <span className="text-6xl opacity-20">📦</span>
                    </div>
                  )}
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button onClick={() => setQuickView(p)}
                      className="quick-view w-full py-3 bg-white/10 backdrop-blur-md text-white text-sm font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all shadow-lg shadow-black/50">
                      👁️ Aperçu Rapide
                    </button>
                  </div>
                  {/* Price Badge */}
                  <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-sm text-emerald-400 px-3 py-1.5 rounded-lg text-sm font-black font-['Space_Grotesk',sans-serif] border border-emerald-500/30 shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
                    {parseFloat(p.price).toLocaleString()} <span className="text-xs font-normal text-slate-400">MAD</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  {p.category && (
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md self-start mb-3 border border-emerald-500/20">
                      {CAT_ICONS[p.category.name] || '📦'} {p.category.name}
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{p.name}</h3>
                  <p className="text-sm text-slate-400 mb-5 line-clamp-2 flex-1">{p.description}</p>

                  {/* Seller */}
                  {p.seller && (
                    <div className="flex items-center gap-3 mb-5 pt-4 border-t border-white/5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-emerald-500/20">
                        {p.seller.name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider">Vendu par</span>
                        <span className="text-sm font-medium text-slate-300">{p.seller.name}</span>
                      </div>
                    </div>
                  )}

                  {p.whatsapp_number && (
                    <a href={`https://wa.me/${p.whatsapp_number.replace(/[^0-9]/g, '')}?text=Bonjour! Je suis intéressé(e) par "${p.name}" sur SOUQ.VERSE.`}
                      target="_blank" rel="noopener noreferrer"
                      className="w-full py-3 bg-green-500 hover:bg-green-400 text-white text-sm font-bold rounded-xl text-center transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      Contacter sur WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ═══════════════ QUICK VIEW MODAL ═══════════════ */}
      {quickView && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4" onClick={() => setQuickView(null)}>
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
          <div className="relative glass neon-border rounded-3xl max-w-lg w-full overflow-hidden animate-fade-in-up shadow-[0_0_50px_rgba(16,185,129,0.15)]" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              {quickView.image_path ? (
                <img src={`${API_BASE}/storage/${quickView.image_path}`} alt={quickView.name}
                  className="w-full h-72 object-cover object-center" />
              ) : (
                <div className="w-full h-72 bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center">
                  <span className="text-7xl opacity-20">📦</span>
                </div>
              )}
              <div className="absolute top-4 right-4">
                <button onClick={() => setQuickView(null)} className="w-10 h-10 bg-slate-950/50 backdrop-blur-md rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-red-500/50 transition-all border border-white/10">
                  ✕
                </button>
              </div>
            </div>

            <div className="p-8">
              {quickView.category && (
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 inline-block mb-4">
                  {CAT_ICONS[quickView.category.name] || '📦'} {quickView.category.name}
                </span>
              )}
              <h3 className="text-2xl font-black text-white mb-3 font-['Space_Grotesk',sans-serif]">{quickView.name}</h3>
              <p className="text-slate-400 text-base mb-6 leading-relaxed">{quickView.description}</p>
              
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                <div className="text-3xl font-black text-emerald-400 font-['Space_Grotesk',sans-serif]">
                  {parseFloat(quickView.price).toLocaleString()} <span className="text-base text-slate-500 font-normal">MAD</span>
                </div>
              </div>

              {quickView.seller && (
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-lg font-black text-white shadow-lg shadow-emerald-500/20">
                    {quickView.seller.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 uppercase tracking-wider mb-0.5">Vendeur Vérifié</span>
                    <span className="block text-base font-bold text-white">{quickView.seller.name}</span>
                  </div>
                </div>
              )}

              {quickView.whatsapp_number && (
                <a href={`https://wa.me/${quickView.whatsapp_number.replace(/[^0-9]/g, '')}?text=Bonjour! Je suis intéressé(e) par "${quickView.name}" sur SOUQ.VERSE.`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-full py-4 bg-green-500 hover:bg-green-400 text-white font-black text-lg rounded-xl text-center transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Contacter le Vendeur
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marketplace;
