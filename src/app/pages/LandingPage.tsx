import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag, Heart, Search, User, Moon, Sun, Menu, X,
  ChevronRight, Star, Truck, Shield, Gift, Zap, ArrowRight,
  LayoutDashboard, Package, Warehouse, Headphones, Megaphone, Bike
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useApp } from '../App';
import { products, categories, testimonials } from '../data/mockData';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

type Props = { navigate: (page: string, id?: string) => void };

/* ─── image bank ─── */
const IMG = {
  hero1:  'https://images.unsplash.com/photo-1631005436794-ccaa79de61ba?w=1600&h=900&fit=crop&auto=format',
  hero2:  'https://images.unsplash.com/photo-1754244575428-8123e0d27ef3?w=1600&h=900&fit=crop&auto=format',
  hero3:  'https://images.unsplash.com/photo-1744551358303-46edae8b374b?w=1600&h=900&fit=crop&auto=format',
  col1:   'https://images.unsplash.com/photo-1727835523545-70ee992b5763?w=800&h=1100&fit=crop&auto=format',
  col2:   'https://images.unsplash.com/photo-1775486102113-1211fff51a8b?w=800&h=600&fit=crop&auto=format',
  col3:   'https://images.unsplash.com/photo-1660059938343-29b00cde5ad9?w=800&h=600&fit=crop&auto=format',
  banner: 'https://images.unsplash.com/photo-1638627433693-604671edcf66?w=1400&h=600&fit=crop&auto=format',
};

const HERO_SLIDES = [
  { tag: 'New Festive 2026', headline: 'Celebrate\nIn Style', sub: 'The season\'s finest kurtas', img: IMG.hero1 },
  { tag: 'Women\'s Collection', headline: 'Graceful\nRadiance', sub: 'Ethnic silhouettes, modern spirit', img: IMG.hero2 },
  { tag: 'Men\'s Heritage', headline: 'Crafted\nFor You', sub: 'Premium cotton & silk blends', img: IMG.hero3 },
];

/* ─── role routing ─── */
const ROLE_NAV: Record<string, { label: string; page: string; icon: any }> = {
  customer:          { label: 'My Account',   page: 'customer-dashboard',  icon: User },
  admin:             { label: 'Admin Panel',   page: 'admin-dashboard',     icon: LayoutDashboard },
  'super-admin':     { label: 'Admin Panel',   page: 'admin-dashboard',     icon: LayoutDashboard },
  'inventory-manager':{ label: 'Inventory',   page: 'inventory-dashboard', icon: Package },
  'warehouse-manager':{ label: 'Warehouse',   page: 'warehouse-dashboard', icon: Warehouse },
  'customer-support':{ label: 'Support',      page: 'support-dashboard',   icon: Headphones },
  'marketing-manager':{ label: 'Marketing',  page: 'marketing-dashboard', icon: Megaphone },
  'delivery-staff':  { label: 'Deliveries',   page: 'delivery-dashboard',  icon: Bike },
};

export function LandingPage({ navigate }: Props) {
  const { theme, setTheme } = useTheme();
  const { user, cart, wishlist } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [pinned, setPinned] = useState(false);
  const [slide, setSlide] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5500, stopOnInteraction: false })]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', () => setSlide(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  useEffect(() => {
    const fn = () => setPinned(window.scrollY > 48);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const roleNav = user?.role ? ROLE_NAV[user.role] : null;

  const newArrivals  = products.filter(p => p.isNew).slice(0, 4);
  const trending     = products.filter(p => p.isTrending).slice(0, 4);
  const bestSellers  = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Jost', system-ui, sans-serif" }}>

      {/* ══════════ NAV ══════════ */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          pinned ? 'bg-background/96 backdrop-blur-lg border-b border-border' : 'bg-transparent'
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-5 md:px-8 h-14 flex items-center gap-6">

          {/* Logo */}
          <button onClick={() => navigate('landing')} className="shrink-0 flex items-center gap-2.5 mr-auto md:mr-0">
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ background: 'linear-gradient(135deg,#2A7A8A,#C4664A)', color: '#fff' }}
            >K</span>
            <span className="font-semibold text-base tracking-tight" style={{ fontFamily: "'Fraunces', serif" }}>
              KurtaVerse
            </span>
          </button>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-foreground/60">
            {['Men', 'Women', 'Wedding', 'Festive', 'Sale'].map(l => (
              <button key={l} onClick={() => navigate('products')}
                className="hover:text-foreground transition-colors">
                {l}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1 ml-auto md:ml-0">
            <button onClick={() => setSearchOpen(s => !s)}
              className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Search size={18} className="text-foreground/70" />
            </button>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-muted transition-colors">
              {theme === 'dark' ? <Sun size={18} className="text-foreground/70" /> : <Moon size={18} className="text-foreground/70" />}
            </button>
            <button onClick={() => navigate('products')} className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Heart size={18} className="text-foreground/70" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-accent text-[9px] text-white flex items-center justify-center font-semibold">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button onClick={() => navigate('cart')} className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <ShoppingBag size={18} className="text-foreground/70" />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-foreground text-[9px] text-background flex items-center justify-center font-semibold">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Role-aware CTA */}
            {user ? (
              <button
                onClick={() => navigate(roleNav?.page ?? 'customer-dashboard')}
                className="hidden md:flex items-center gap-1.5 pl-3 pr-4 py-1.5 rounded-lg bg-foreground text-background text-xs font-semibold ml-1 hover:opacity-80 transition-opacity"
              >
                {roleNav && <roleNav.icon size={13} />}
                {roleNav?.label ?? 'Dashboard'}
              </button>
            ) : (
              <button
                onClick={() => navigate('auth')}
                className="hidden md:flex items-center gap-1.5 pl-3 pr-4 py-1.5 rounded-lg bg-foreground text-background text-xs font-semibold ml-1 hover:opacity-80 transition-opacity"
              >
                <User size={13} />
                Sign In
              </button>
            )}
            <button className="md:hidden p-2" onClick={() => setMenuOpen(m => !m)}>
              {menuOpen ? <X size={20} className="text-foreground" /> : <Menu size={20} className="text-foreground" />}
            </button>
          </div>
        </div>

        {/* Search dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
              className="overflow-hidden bg-background border-b border-border"
            >
              <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-3">
                <div className="relative">
                  <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input autoFocus type="text" value={query} onChange={e => setQuery(e.target.value)}
                    placeholder="Search kurtas, fabric, occasion…"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-secondary rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
              className="overflow-hidden bg-background border-b border-border md:hidden"
            >
              <div className="px-5 py-4 space-y-1">
                {['Men', 'Women', 'Wedding', 'Festive', 'Sale'].map(l => (
                  <button key={l} onClick={() => { navigate('products'); setMenuOpen(false); }}
                    className="w-full text-left px-3 py-2.5 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-secondary rounded-lg transition-colors">
                    {l}
                  </button>
                ))}
                <div className="pt-2 border-t border-border mt-2">
                  {user ? (
                    <button onClick={() => navigate(roleNav?.page ?? 'customer-dashboard')}
                      className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-background bg-foreground rounded-lg">
                      {roleNav && <roleNav.icon size={14} />}
                      {roleNav?.label ?? 'Dashboard'}
                    </button>
                  ) : (
                    <button onClick={() => navigate('auth')}
                      className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-background bg-foreground rounded-lg">
                      <User size={14} /> Sign In
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ══════════ HERO CAROUSEL ══════════ */}
      <section className="relative overflow-hidden">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {HERO_SLIDES.map((s, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0">
                <div className="relative h-[90vh] min-h-[540px] max-h-[820px] bg-secondary">
                  <img src={s.img} alt={s.headline} className="absolute inset-0 w-full h-full object-cover" />
                  {/* gradient */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.28) 60%, transparent 100%)' }} />
                  {/* content */}
                  <div className="relative z-10 h-full flex flex-col justify-end pb-16 px-6 md:px-16 lg:px-24 max-w-screen-xl mx-auto w-full">
                    <motion.span
                      key={`tag-${i}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="inline-block text-[11px] font-semibold tracking-[0.22em] uppercase text-white/60 mb-4"
                    >{s.tag}</motion.span>
                    <motion.h1
                      key={`h1-${i}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 }}
                      className="text-5xl sm:text-6xl lg:text-[5.5rem] font-light leading-[1.02] text-white whitespace-pre-line mb-4"
                      style={{ fontFamily: "'Fraunces', serif", letterSpacing: '-0.025em' }}
                    >{s.headline}</motion.h1>
                    <motion.p
                      key={`sub-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: 0.18 }}
                      className="text-white/60 text-sm mb-7"
                    >{s.sub}</motion.p>
                    <motion.button
                      key={`cta-${i}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.24 }}
                      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      onClick={() => navigate('products')}
                      className="self-start inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#111] text-sm font-semibold hover:shadow-xl transition-shadow group"
                    >
                      Shop Now <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => emblaApi?.scrollTo(i)}
              className={`rounded-full transition-all duration-300 ${i === slide ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      </section>

      {/* ══════════ PROMISES ══════════ */}
      <section className="border-b border-border bg-secondary/50">
        <div className="max-w-screen-xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border divide-y md:divide-y-0">
            {[
              { icon: Truck,   title: 'Free Shipping',   sub: 'Orders ₹999+' },
              { icon: Shield,  title: '100% Authentic',  sub: 'Certified fabrics' },
              { icon: Gift,    title: 'Gift Wrapping',   sub: 'On request' },
              { icon: Zap,     title: 'Fast Delivery',   sub: '2–5 days' },
            ].map(({ icon: I, title, sub }, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-4">
                <I size={18} className="text-accent shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-foreground">{title}</p>
                  <p className="text-[11px] text-muted-foreground">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ EDITORIAL GRID ══════════ */}
      <section className="max-w-screen-xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-2">Collections</p>
            <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "'Fraunces', serif" }}>
              Shop the World of KurtaVerse
            </h2>
          </div>
          <button onClick={() => navigate('products')}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-foreground/60 hover:text-foreground transition-colors">
            All Collections <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {/* large left */}
          <motion.button
            onClick={() => navigate('products')}
            whileHover="h" className="md:row-span-2 relative rounded-2xl overflow-hidden bg-secondary group"
            style={{ minHeight: 380 }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          >
            <motion.img src={IMG.col1} alt="Men's Heritage"
              variants={{ h: { scale: 1.06 } }} transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-left">
              <p className="text-white/60 text-[10px] font-medium tracking-widest uppercase mb-1">Premium Cotton & Silk</p>
              <h3 className="text-white text-xl font-light" style={{ fontFamily: "'Fraunces', serif" }}>
                Men's Heritage
              </h3>
            </div>
          </motion.button>

          {/* top right */}
          <motion.button
            onClick={() => navigate('products')}
            whileHover="h" className="relative rounded-2xl overflow-hidden bg-secondary group"
            style={{ minHeight: 180 }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.07 }}
          >
            <motion.img src={IMG.col2} alt="Women's Festive"
              variants={{ h: { scale: 1.06 } }} transition={{ duration: 0.6 }}
              className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-left">
              <h3 className="text-white text-lg font-light" style={{ fontFamily: "'Fraunces', serif" }}>Women's Festive</h3>
            </div>
          </motion.button>

          {/* bottom right */}
          <motion.button
            onClick={() => navigate('products')}
            whileHover="h" className="relative rounded-2xl overflow-hidden bg-secondary group"
            style={{ minHeight: 180 }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.14 }}
          >
            <motion.img src={IMG.col3} alt="Designer Kurtas"
              variants={{ h: { scale: 1.06 } }} transition={{ duration: 0.6 }}
              className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 text-left">
              <h3 className="text-white text-lg font-light" style={{ fontFamily: "'Fraunces', serif" }}>Designer Kurtas</h3>
            </div>
          </motion.button>
        </div>
      </section>

      {/* ══════════ CATEGORY SCROLL ══════════ */}
      <section className="bg-secondary/40 py-4 border-y border-border overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-5 md:px-8">
          <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1">
            {categories.map((c, i) => (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                onClick={() => navigate('products')}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background text-[12px] font-medium text-foreground/70 hover:border-foreground hover:text-foreground whitespace-nowrap shrink-0 transition-all"
              >
                <span className="text-base leading-none">{c.icon}</span> {c.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ NEW ARRIVALS ══════════ */}
      <Grid tag="Just In" title="New Arrivals" items={newArrivals} navigate={navigate} />

      {/* ══════════ BRAND STORY ══════════ */}
      <section className="relative overflow-hidden">
        <img src={IMG.banner} alt="Brand story" className="w-full h-[420px] object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,rgba(0,0,0,0.72) 0%,rgba(0,0,0,0.28) 65%,transparent 100%)' }} />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-screen-xl mx-auto px-6 md:px-16 w-full">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-white/50 text-[11px] font-semibold tracking-[0.22em] uppercase mb-3">Our Heritage</p>
              <h2 className="text-3xl md:text-5xl font-light text-white leading-tight mb-5 max-w-md"
                style={{ fontFamily: "'Fraunces', serif" }}>
                Tradition Woven Into Every Thread
              </h2>
              <p className="text-white/60 text-sm max-w-xs mb-7 leading-relaxed">
                From looms in Lucknow to doorsteps across India — we carry centuries of craft forward.
              </p>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={() => navigate('products')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-foreground bg-white group">
                Explore All <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════ TRENDING ══════════ */}
      <Grid tag="This Season" title="Trending Now" items={trending} navigate={navigate} />

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-2">Reviews</p>
            <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "'Fraunces', serif" }}>
              Loved by Thousands
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div key={t.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star key={si} size={13} className={si < t.rating ? 'fill-amber-400 text-amber-400' : 'text-muted'} />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed flex-1">&ldquo;{t.comment}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover bg-muted" />
                  <div>
                    <p className="text-xs font-semibold text-foreground">{t.name}</p>
                    <p className="text-[11px] text-muted-foreground">{t.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ BEST SELLERS ══════════ */}
      <Grid tag="All-time Favorites" title="Best Sellers" items={bestSellers} navigate={navigate} />

      {/* ══════════ NEWSLETTER ══════════ */}
      <section className="py-16 md:py-20 px-5 md:px-8 bg-foreground">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-accent mb-3">Newsletter</p>
          <h2 className="text-3xl md:text-4xl font-light text-background mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
            15% Off Your First Order
          </h2>
          <p className="text-background/50 text-sm mb-8">
            New drops, lookbooks, and exclusive deals — straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 max-w-sm mx-auto">
            <input type="email" placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl text-sm bg-background/10 border border-background/20 text-background placeholder:text-background/40 focus:outline-none focus:ring-2 focus:ring-accent/50" />
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-foreground bg-background">
              Subscribe
            </motion.button>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="bg-card border-t border-border py-14 px-5 md:px-8">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg,#2A7A8A,#C4664A)' }}>K</span>
                <span className="font-semibold text-sm" style={{ fontFamily: "'Fraunces', serif" }}>KurtaVerse</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Premium ethnic fashion, delivered with pride across India.
              </p>
            </div>
            {[
              { h: 'Shop', links: ["Men's Kurtas", "Women's Kurtas", 'Wedding', 'Festive', 'New Arrivals'] },
              { h: 'Account', links: user ? ['My Orders', 'Wishlist', 'Addresses', 'Rewards', roleNav?.label ?? 'Dashboard'] : ['Sign In', 'Register', 'Track Order', 'Wishlist'] },
              { h: 'Help', links: ['Track Order', 'Returns', 'Size Guide', 'Contact Us', 'FAQs'] },
              { h: 'Company', links: ['About Us', 'Careers', 'Press', 'Privacy', 'Terms'] },
            ].map(({ h, links }) => (
              <div key={h}>
                <p className="text-xs font-semibold text-foreground mb-3 tracking-wide">{h}</p>
                <ul className="space-y-2">
                  {links.map(l => (
                    <li key={l}>
                      <button onClick={() => navigate('products')}
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[11px] text-muted-foreground">© 2026 KurtaVerse · Made in India</p>
            <p className="text-[11px] text-muted-foreground">Crafted with care for every occasion</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ══════════ PRODUCT GRID ══════════ */
function Grid({ tag, title, items, navigate }: {
  tag: string; title: string; items: any[];
  navigate: (page: string, id?: string) => void;
}) {
  const { toggleWishlist, wishlist } = useApp();

  return (
    <section className="max-w-screen-xl mx-auto px-5 md:px-8 py-16 md:py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-2">{tag}</p>
          <h2 className="text-3xl md:text-4xl font-light" style={{ fontFamily: "'Fraunces', serif" }}>{title}</h2>
        </div>
        <button onClick={() => navigate('products')}
          className="hidden sm:flex items-center gap-1 text-xs font-semibold text-foreground/50 hover:text-foreground transition-colors">
          View All <ChevronRight size={13} />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {items.map((p, i) => (
          <motion.div key={p.id}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="group cursor-pointer"
          >
            {/* image */}
            <div className="relative rounded-xl overflow-hidden bg-secondary mb-3"
              onClick={() => navigate('product-detail', p.id)}>
              <img src={p.image} alt={p.name}
                className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700" />
              {/* discount */}
              {p.originalPrice && (
                <span className="absolute top-2.5 left-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent text-white">
                  {Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}% OFF
                </span>
              )}
              {/* wishlist — appears on hover */}
              <button
                onClick={e => { e.stopPropagation(); toggleWishlist(p.id); }}
                className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Heart size={13} className={wishlist.includes(p.id) ? 'fill-red-500 text-red-500' : 'text-foreground/60'} />
              </button>
              {/* quick view bar */}
              <div className="absolute bottom-0 inset-x-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <button
                  onClick={e => { e.stopPropagation(); navigate('product-detail', p.id); }}
                  className="w-full py-2.5 text-[11px] font-semibold text-white text-center"
                  style={{ background: 'rgba(17,17,17,0.88)', backdropFilter: 'blur(6px)' }}
                >
                  Quick View
                </button>
              </div>
            </div>
            {/* info */}
            <div onClick={() => navigate('product-detail', p.id)}>
              <h3 className="text-sm font-medium text-foreground leading-snug mb-1 group-hover:text-accent transition-colors line-clamp-1">
                {p.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-semibold">₹{p.price.toLocaleString('en-IN')}</span>
                {p.originalPrice && (
                  <span className="text-[11px] text-muted-foreground line-through">₹{p.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Star size={11} className="fill-amber-400 text-amber-400" />
                <span>{p.rating}</span>
                <span>({p.reviews})</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="sm:hidden mt-8 text-center">
        <button onClick={() => navigate('products')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground/70">
          View All <ChevronRight size={14} />
        </button>
      </div>
    </section>
  );
}
