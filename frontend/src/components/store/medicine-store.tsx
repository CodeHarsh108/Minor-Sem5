import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { toast } from 'sonner';
import axios from 'axios';
import {
  Search,
  ShoppingCart,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  Smartphone,
  Wallet,
  Landmark,
  CheckCircle2,
  Truck,
  Shield,
  Star,
  Pill,
  Leaf,
  Sparkles,
  Heart,
  Package,
  Clock,
  Filter,
  ChevronDown,
  BadgePercent,
  Zap,
  ArrowRight,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../App';
import { API_BASE_URL as BACKEND_URL } from '../../utils/constants';

const API = BACKEND_URL;

// ─── Types ───────────────────────────────────────
interface Product {
  id: string;
  name: string;
  type: 'allopathic' | 'ayurvedic';
  disease: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  discount: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
}

// ─── Deterministic pricing from name hash ────────
function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + ch;
    hash |= 0;
  }
  return Math.abs(hash);
}

function generateProductMeta(name: string, type: string) {
  const h = hashCode(name + type);
  const basePrice = type === 'ayurvedic'
    ? 120 + (h % 380)
    : 25 + (h % 450);
  const discount = [0, 5, 10, 12, 15, 18, 20, 25][(h >> 4) % 8];
  const price = Math.round(basePrice * (1 - discount / 100));
  const rating = 3.8 + ((h % 13) / 10);
  const reviews = 12 + (h % 288);
  const inStock = (h % 10) !== 0; // 90% in stock
  return { price, originalPrice: basePrice, discount, rating: Math.min(rating, 5.0), reviews, inStock };
}

// ─── CSS Keyframes (injected once) ──────────────
const STORE_STYLES = `
@keyframes store-fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes store-slideIn {
  from { opacity: 0; transform: translateX(100%); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes store-shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes store-pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(96,165,250,0.1); }
  50% { box-shadow: 0 0 30px rgba(96,165,250,0.25); }
}
@keyframes store-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}
@keyframes store-count-bounce {
  0% { transform: scale(1); }
  50% { transform: scale(1.35); }
  100% { transform: scale(1); }
}
.store-skeleton {
  background: linear-gradient(90deg, rgba(96,165,250,0.05) 25%, rgba(96,165,250,0.12) 50%, rgba(96,165,250,0.05) 75%);
  background-size: 200% 100%;
  animation: store-shimmer 1.5s infinite;
  border-radius: 12px;
}
.store-product-card {
  animation: store-fadeIn 0.5s ease both;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.store-product-card:hover {
  transform: translateY(-6px) scale(1.01);
  box-shadow: 0 20px 50px rgba(0,0,0,0.4), 0 0 30px rgba(96,165,250,0.08);
}
.store-product-img {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.store-product-card:hover .store-product-img {
  transform: scale(1.08);
  opacity: 0.95 !important;
}
.store-btn-add {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}
.store-btn-add::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s;
}
.store-btn-add:hover::after {
  transform: translateX(100%);
}
.store-filter-chip {
  transition: all 0.25s ease;
  cursor: pointer;
  user-select: none;
}
.store-filter-chip:hover {
  transform: translateY(-1px);
}
.store-cart-badge {
  animation: store-count-bounce 0.3s ease;
}
`;

// ─── Component ──────────────────────────────────
export const MedicineStore: React.FC = () => {
  const { user } = useAuth();

  // ─── Data State ──────
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [diseases, setDiseases] = useState<string[]>([]);

  // ─── Filter State ────
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'allopathic' | 'ayurvedic'>('all');
  const [selectedDisease, setSelectedDisease] = useState('all');
  const [showDiseaseDropdown, setShowDiseaseDropdown] = useState(false);
  const diseaseDropdownRef = useRef<HTMLDivElement>(null);

  // ─── Cart State ──────
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);

  // ─── Checkout State ──
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3 | 4>(1);
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);
  const [processingStepText, setProcessingStepText] = useState('');
  const [orderId, setOrderId] = useState('');
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: user ? `${user.firstName} ${user.lastName}` : '',
    email: user ? user.email : '',
    phone: user?.contactNumber || '',
    address: '', city: '', zipCode: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet' | 'netbanking'>('card');
  const [cardDetails, setCardDetails] = useState({ cardNumber: '4242 4242 4242 4242', expiry: '12/29', cvv: '123' });
  const [upiId, setUpiId] = useState('ayurveda@paytm');

  // ─── Wishlist (visual only) ─────
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  // ─── Fetch medicines from API ──
  useEffect(() => {
    const fetchMedicines = async () => {
      setIsLoading(true);
      setLoadError('');
      try {
        const { data } = await axios.get(`${API}/user/all-medicines`);
        const meds: Product[] = (data.medicines || []).map((m: any) => ({
          id: m.id,
          name: m.name,
          type: m.type,
          disease: m.disease,
          ...generateProductMeta(m.name, m.type)
        }));
        setAllProducts(meds);

        // Extract unique diseases
        const uniqueDiseases = Array.from(new Set(meds.map(m => m.disease))).sort();
        setDiseases(uniqueDiseases);
      } catch (err: any) {
        console.error('Failed to fetch medicines:', err);
        setLoadError(err?.response?.data?.message || 'Could not load medicines. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchMedicines();
  }, []);

  // ─── Cart persistence ─────────
  useEffect(() => {
    try {
      const key = user ? `ayurStoreCart_${user.id || user._id}` : 'ayurStoreCart_guest';
      const saved = localStorage.getItem(key);
      if (saved) setCart(JSON.parse(saved));
    } catch (e) { console.error('Cart load failed', e); }
  }, [user]);

  const saveCart = useCallback((newCart: CartItem[]) => {
    try {
      const key = user ? `ayurStoreCart_${user.id || user._id}` : 'ayurStoreCart_guest';
      localStorage.setItem(key, JSON.stringify(newCart));
    } catch (e) { console.error('Cart save failed', e); }
  }, [user]);

  // ─── Close disease dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (diseaseDropdownRef.current && !diseaseDropdownRef.current.contains(e.target as Node)) {
        setShowDiseaseDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ─── Cart Actions ─────────────
  const handleAddToCart = (product: Product) => {
    if (!product.inStock) { toast.error('This item is currently out of stock'); return; }
    setCart(prev => {
      const idx = prev.findIndex(i => i.product.id === product.id);
      const newCart = idx > -1
        ? prev.map((item, i) => i === idx ? { ...item, quantity: item.quantity + 1 } : item)
        : [...prev, { product, quantity: 1 }];
      saveCart(newCart);
      return newCart;
    });
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 400);
    toast.success(`${product.name} added to cart`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      const newCart = prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter((i): i is CartItem => i !== null);
      saveCart(newCart);
      return newCart;
    });
  };

  const handleRemoveFromCart = (productId: string, name: string) => {
    setCart(prev => {
      const newCart = prev.filter(i => i.product.id !== productId);
      saveCart(newCart);
      return newCart;
    });
    toast.success(`Removed ${name}`);
  };

  // ─── Cart calculations ────────
  const cartSummary = useMemo(() => {
    const subtotal = cart.reduce((t, i) => t + i.product.price * i.quantity, 0);
    const shipping = subtotal > 500 || subtotal === 0 ? 0 : 49;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;
    const totalItems = cart.reduce((t, i) => t + i.quantity, 0);
    const savings = cart.reduce((t, i) => t + (i.product.originalPrice - i.product.price) * i.quantity, 0);
    return { subtotal, shipping, tax, total, totalItems, savings };
  }, [cart]);

  // ─── Filtered Products ────────
  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.disease.toLowerCase().includes(searchTerm.toLowerCase());
      const matchType = selectedType === 'all' || p.type === selectedType;
      const matchDisease = selectedDisease === 'all' || p.disease === selectedDisease;
      return matchSearch && matchType && matchDisease;
    });
  }, [allProducts, searchTerm, selectedType, selectedDisease]);

  // Stats
  const stats = useMemo(() => ({
    total: allProducts.length,
    ayurvedic: allProducts.filter(p => p.type === 'ayurvedic').length,
    allopathic: allProducts.filter(p => p.type === 'allopathic').length,
    diseases: diseases.length
  }), [allProducts, diseases]);

  // ─── Checkout logic ───────────
  const handleShippingChange = (field: keyof ShippingInfo, value: string) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutStep === 1) {
      if (!shippingInfo.fullName || !shippingInfo.email || !shippingInfo.phone || !shippingInfo.address || !shippingInfo.city || !shippingInfo.zipCode) {
        toast.error('Please fill all required fields');
        return;
      }
      setCheckoutStep(2);
      return;
    }
    if (checkoutStep === 2) {
      setCheckoutStep(3);
      setIsProcessingOrder(true);
      const steps = [
        'Validating shipping address...',
        'Connecting to payment gateway...',
        'Authorizing payment...',
        'Confirming inventory...',
        'Generating invoice...'
      ];
      for (const step of steps) {
        setProcessingStepText(step);
        await new Promise(r => setTimeout(r, 700));
      }
      setIsProcessingOrder(false);
      setOrderId(`ORD-${Math.floor(100000 + Math.random() * 900000)}`);
      setCheckoutStep(4);
      setCart([]);
      const key = user ? `ayurStoreCart_${user.id || user._id}` : 'ayurStoreCart_guest';
      localStorage.removeItem(key);
      toast.success('Order placed successfully!');
    }
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => {
      const ns = new Set(prev);
      if (ns.has(id)) { ns.delete(id); toast('Removed from wishlist'); }
      else { ns.add(id); toast.success('Added to wishlist ❤️'); }
      return ns;
    });
  };

  // ─── Render ───────────────────
  return (
    <div className="ayur-page-dark" style={{ minHeight: '100vh', paddingBottom: 60 }}>
      <style>{STORE_STYLES}</style>

      {/* BG decorations */}
      <div style={{ position: 'fixed', top: '5%', left: '8%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '10%', right: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* ════════════════════ HERO HEADER ════════════════════ */}
        <div style={{ padding: '40px 0 32px', textAlign: 'center', animation: 'store-fadeIn 0.6s ease both' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px',
            background: 'linear-gradient(135deg, rgba(96,165,250,0.12), rgba(52,211,153,0.08))',
            border: '1px solid rgba(96,165,250,0.25)', borderRadius: 50, marginBottom: 20
          }}>
            <Sparkles size={14} color="#60a5fa" />
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', color: '#93c5fd', textTransform: 'uppercase' as const }}>
              Digital Pharmacy
            </span>
          </div>

          <h1 style={{
            fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(32px, 5vw, 56px)',
            color: '#eff6ff', lineHeight: 1.1, margin: '0 0 16px'
          }}>
            Medicine <em style={{ color: '#60a5fa', fontStyle: 'italic' }}>Store</em>
          </h1>
          <p style={{ color: 'rgba(191,219,254,0.55)', fontSize: 16, maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.7 }}>
            Browse genuine Ayurvedic & Allopathic medicines sourced from our verified database. Fast delivery, secure checkout.
          </p>

          {/* Stats Row */}
          {!isLoading && !loadError && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap', animation: 'store-fadeIn 0.8s ease both' }}>
              {[
                { icon: <Package size={16} />, value: stats.total, label: 'Products', color: '#60a5fa' },
                { icon: <Leaf size={16} />, value: stats.ayurvedic, label: 'Ayurvedic', color: '#34d399' },
                { icon: <Pill size={16} />, value: stats.allopathic, label: 'Allopathic', color: '#818cf8' },
                { icon: <Zap size={16} />, value: stats.diseases, label: 'Categories', color: '#f59e0b' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color
                  }}>{s.icon}</div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 18, color: '#eff6ff' }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: 'rgba(191,219,254,0.45)' }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ════════════════════ TRUST BANNER ════════════════════ */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 32, padding: '16px 0',
          borderTop: '1px solid rgba(96,165,250,0.08)', borderBottom: '1px solid rgba(96,165,250,0.08)'
        }}>
          {[
            { icon: <Truck size={15} />, text: 'Free Shipping ₹500+' },
            { icon: <Shield size={15} />, text: '100% Genuine' },
            { icon: <Clock size={15} />, text: '24h Delivery' },
            { icon: <BadgePercent size={15} />, text: 'Best Prices' },
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(191,219,254,0.5)', fontSize: 12, fontWeight: 600 }}>
              <span style={{ color: '#60a5fa' }}>{t.icon}</span>
              {t.text}
            </div>
          ))}
        </div>

        {/* ════════════════════ TOOLBAR ════════════════════ */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 28,
          animation: 'store-fadeIn 0.7s ease both'
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: '1 1 320px', maxWidth: 460 }}>
            <Search size={16} color="#60a5fa" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search medicines, diseases..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                width: '100%', padding: '12px 14px 12px 40px',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(96,165,250,0.18)',
                borderRadius: 14, color: '#eff6ff', fontFamily: "'DM Sans',sans-serif",
                fontSize: 14, outline: 'none', boxSizing: 'border-box',
                transition: 'border-color 0.2s, box-shadow 0.2s'
              }}
              onFocus={e => { e.currentTarget.style.borderColor = 'rgba(96,165,250,0.45)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(96,165,250,0.08)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = 'rgba(96,165,250,0.18)'; e.currentTarget.style.boxShadow = 'none'; }}
            />
          </div>

          {/* Right side: type toggle + cart */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Type toggle chips */}
            <div style={{ display: 'flex', gap: 6, background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 4, border: '1px solid rgba(96,165,250,0.1)' }}>
              {([
                { id: 'all', label: 'All', icon: null },
                { id: 'ayurvedic', label: '🌿 Ayurvedic', icon: null },
                { id: 'allopathic', label: '💊 Allopathic', icon: null }
              ] as const).map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  className="store-filter-chip"
                  style={{
                    padding: '7px 14px', borderRadius: 8, border: 'none', fontSize: 12, fontWeight: 700,
                    fontFamily: "'Syne',sans-serif",
                    background: selectedType === t.id
                      ? (t.id === 'ayurvedic' ? 'rgba(52,211,153,0.15)' : t.id === 'allopathic' ? 'rgba(129,140,248,0.15)' : 'rgba(96,165,250,0.15)')
                      : 'transparent',
                    color: selectedType === t.id
                      ? (t.id === 'ayurvedic' ? '#34d399' : t.id === 'allopathic' ? '#818cf8' : '#60a5fa')
                      : 'rgba(191,219,254,0.45)'
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Disease filter dropdown */}
            <div ref={diseaseDropdownRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setShowDiseaseDropdown(!showDiseaseDropdown)}
                className="store-filter-chip"
                style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '9px 14px',
                  background: selectedDisease !== 'all' ? 'rgba(245,158,11,0.12)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${selectedDisease !== 'all' ? 'rgba(245,158,11,0.3)' : 'rgba(96,165,250,0.15)'}`,
                  borderRadius: 10, color: selectedDisease !== 'all' ? '#f59e0b' : 'rgba(191,219,254,0.5)',
                  fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans',sans-serif"
                }}
              >
                <Filter size={13} />
                <span>{selectedDisease === 'all' ? 'All Diseases' : selectedDisease}</span>
                <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: showDiseaseDropdown ? 'rotate(180deg)' : 'none' }} />
              </button>

              {showDiseaseDropdown && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 6px)', right: 0, width: 260,
                  background: '#0d2243', border: '1px solid rgba(96,165,250,0.2)', borderRadius: 16,
                  boxShadow: '0 16px 48px rgba(0,0,0,0.5)', zIndex: 50, maxHeight: 320, overflowY: 'auto',
                  padding: 6, animation: 'store-fadeIn 0.2s ease'
                }}>
                  <button
                    onClick={() => { setSelectedDisease('all'); setShowDiseaseDropdown(false); }}
                    style={{
                      width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 8,
                      border: 'none', fontSize: 12, fontWeight: selectedDisease === 'all' ? 700 : 500,
                      background: selectedDisease === 'all' ? 'rgba(96,165,250,0.12)' : 'transparent',
                      color: selectedDisease === 'all' ? '#60a5fa' : 'rgba(191,219,254,0.55)', cursor: 'pointer'
                    }}
                  >
                    All Diseases ({stats.total})
                  </button>
                  {diseases.map(d => {
                    const count = allProducts.filter(p => p.disease === d).length;
                    return (
                      <button
                        key={d}
                        onClick={() => { setSelectedDisease(d); setShowDiseaseDropdown(false); }}
                        style={{
                          width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 8,
                          border: 'none', fontSize: 12, fontWeight: selectedDisease === d ? 700 : 500,
                          background: selectedDisease === d ? 'rgba(245,158,11,0.12)' : 'transparent',
                          color: selectedDisease === d ? '#f59e0b' : 'rgba(191,219,254,0.55)', cursor: 'pointer',
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                        }}
                      >
                        <span>{d}</span>
                        <span style={{ fontSize: 10, opacity: 0.6, background: 'rgba(255,255,255,0.06)', padding: '2px 7px', borderRadius: 8 }}>{count}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              style={{
                background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
                border: 'none', borderRadius: 50, color: '#fff',
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px',
                fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13,
                cursor: 'pointer', boxShadow: '0 4px 20px rgba(37,99,235,0.3)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                animation: cartBounce ? 'store-count-bounce 0.3s ease' : 'none'
              }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.4)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,99,235,0.3)'; }}
            >
              <ShoppingCart size={16} />
              <span>Cart</span>
              {cartSummary.totalItems > 0 && (
                <span className="store-cart-badge" style={{
                  background: '#ef4444', padding: '1px 7px', borderRadius: 10, fontSize: 11, fontWeight: 800,
                  minWidth: 18, textAlign: 'center'
                }}>
                  {cartSummary.totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ════════════════════ PRODUCT GRID ════════════════════ */}
        {isLoading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 20 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)', borderRadius: 20, border: '1px solid rgba(96,165,250,0.08)',
                overflow: 'hidden', animation: 'store-fadeIn 0.5s ease both', animationDelay: `${i * 0.08}s`
              }}>
                <div className="store-skeleton" style={{ height: 140 }} />
                <div style={{ padding: 18 }}>
                  <div className="store-skeleton" style={{ height: 16, width: '80%', marginBottom: 10 }} />
                  <div className="store-skeleton" style={{ height: 12, width: '60%', marginBottom: 14 }} />
                  <div className="store-skeleton" style={{ height: 12, width: '40%', marginBottom: 18 }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div className="store-skeleton" style={{ height: 24, width: 60 }} />
                    <div className="store-skeleton" style={{ height: 32, width: 90, borderRadius: 20 }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div className="ayur-glass-card" style={{ textAlign: 'center', padding: '60px 24px' }}>
            <RefreshCw size={40} color="rgba(239,68,68,0.4)" style={{ marginBottom: 16 }} />
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, color: '#eff6ff', margin: '0 0 8px' }}>
              Failed to Load
            </h3>
            <p style={{ color: 'rgba(191,219,254,0.4)', fontSize: 14, margin: '0 0 20px', maxWidth: 360, marginInline: 'auto' }}>
              {loadError}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="ayur-btn-primary"
              style={{ padding: '10px 24px', fontSize: 13 }}
            >
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="ayur-glass-card" style={{ textAlign: 'center', padding: '60px 24px' }}>
            <ShoppingBag size={48} color="rgba(96,165,250,0.2)" style={{ marginBottom: 16 }} />
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, color: '#eff6ff', margin: '0 0 8px' }}>
              No Products Found
            </h3>
            <p style={{ color: 'rgba(191,219,254,0.4)', fontSize: 14, margin: 0, maxWidth: 360, marginInline: 'auto' }}>
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        ) : (
          <>
            {/* Results count */}
            <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, color: 'rgba(191,219,254,0.4)' }}>
                Showing <strong style={{ color: '#60a5fa' }}>{filteredProducts.length}</strong> of {allProducts.length} products
              </span>
              {selectedDisease !== 'all' && (
                <span style={{
                  padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700,
                  background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', color: '#f59e0b',
                  display: 'inline-flex', alignItems: 'center', gap: 4
                }}>
                  {selectedDisease}
                  <X size={10} style={{ cursor: 'pointer' }} onClick={() => setSelectedDisease('all')} />
                </span>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 20 }}>
              {filteredProducts.map((product, index) => {
                const isAyur = product.type === 'ayurvedic';
                const isInCart = cart.some(i => i.product.id === product.id);
                const accentColor = isAyur ? '#34d399' : '#818cf8';
                const accentBg = isAyur ? 'rgba(52,211,153,' : 'rgba(129,140,248,';

                return (
                  <div
                    key={product.id}
                    className="store-product-card"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isInCart ? accentBg + '0.3)' : 'rgba(96,165,250,0.1)'}`,
                      borderRadius: 20, overflow: 'hidden',
                      display: 'flex', flexDirection: 'column',
                      animationDelay: `${Math.min(index * 0.04, 0.6)}s`
                    }}
                  >
                    {/* Visual Header */}
                    <div className="card-img-zone" style={{
                      height: 140, position: 'relative', overflow: 'hidden',
                      background: '#040d1a'
                    }}>
                      {/* Product Image */}
                      <img 
                        src={isAyur ? '/ayurvedic_product.png' : '/allopathic_product.png'} 
                        alt={product.name}
                        className="store-product-img"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          opacity: 0.8,
                          display: 'block'
                        }}
                      />

                      {/* Dark overlay for contrast */}
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to top, rgba(11,29,58,0.7) 0%, rgba(11,29,58,0.1) 60%, rgba(11,29,58,0.4) 100%)',
                        pointerEvents: 'none'
                      }} />

                      {/* Type badge */}
                      <span style={{
                        position: 'absolute', top: 10, left: 10, padding: '3px 10px', borderRadius: 20,
                        fontSize: 9, fontWeight: 800, fontFamily: "'Syne',sans-serif",
                        background: accentBg + '0.25)', border: `1px solid ${accentBg}0.5)`, color: accentColor,
                        textTransform: 'uppercase' as const, letterSpacing: '0.05em', zIndex: 5
                      }}>
                        {product.type}
                      </span>

                      {/* Discount badge */}
                      {product.discount > 0 && (
                        <span style={{
                          position: 'absolute', top: 10, right: 10, padding: '3px 8px', borderRadius: 8,
                          fontSize: 10, fontWeight: 800, background: 'rgba(239,68,68,0.25)',
                          border: '1px solid rgba(239,68,68,0.5)', color: '#f87171', zIndex: 5
                        }}>
                          -{product.discount}%
                        </span>
                      )}

                      {/* Wishlist */}
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                        style={{
                          position: 'absolute', bottom: 10, right: 10, width: 30, height: 30,
                          borderRadius: '50%', border: 'none', cursor: 'pointer',
                          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'transform 0.2s', zIndex: 10
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.15)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <Heart
                          size={14}
                          fill={wishlist.has(product.id) ? '#ef4444' : 'transparent'}
                          color={wishlist.has(product.id) ? '#ef4444' : 'rgba(255,255,255,0.7)'}
                        />
                      </button>

                      {/* Out of stock overlay */}
                      {!product.inStock && (
                        <div style={{
                          position: 'absolute', inset: 0,
                          background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(2px)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          zIndex: 20
                        }}>
                          <span style={{ color: '#f87171', fontWeight: 800, fontSize: 13, fontFamily: "'Syne',sans-serif", letterSpacing: '0.05em' }}>
                            OUT OF STOCK
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                      {/* Disease tag */}
                      <span style={{
                        fontSize: 9, fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase' as const,
                        letterSpacing: '0.08em', marginBottom: 6
                      }}>
                        {product.disease}
                      </span>

                      <h4 style={{
                        fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: '#eff6ff',
                        margin: '0 0 8px', lineHeight: 1.35
                      }}>
                        {product.name}
                      </h4>

                      {/* Rating */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 14 }}>
                        <div style={{ display: 'flex', gap: 1 }}>
                          {[1, 2, 3, 4, 5].map(s => (
                            <Star key={s} size={11}
                              fill={s <= Math.floor(product.rating) ? '#f59e0b' : 'transparent'}
                              color={s <= Math.floor(product.rating) ? '#f59e0b' : 'rgba(255,255,255,0.12)'}
                            />
                          ))}
                        </div>
                        <span style={{ fontSize: 10, color: 'rgba(191,219,254,0.4)' }}>{product.rating.toFixed(1)} ({product.reviews})</span>
                      </div>

                      {/* Price + Add to cart */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                            <span style={{ fontSize: 20, fontWeight: 800, color: '#eff6ff', fontFamily: "'Syne',sans-serif" }}>
                              ₹{product.price}
                            </span>
                            {product.discount > 0 && (
                              <span style={{ fontSize: 12, color: 'rgba(191,219,254,0.3)', textDecoration: 'line-through' }}>
                                ₹{product.originalPrice}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() => handleAddToCart(product)}
                          disabled={!product.inStock}
                          className="store-btn-add"
                          style={{
                            padding: '8px 16px', border: 'none', borderRadius: 20,
                            background: isInCart ? accentBg + '0.2)' : 'rgba(255,255,255,0.06)',
                            color: isInCart ? accentColor : '#93c5fd',
                            fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 11,
                            cursor: product.inStock ? 'pointer' : 'not-allowed',
                            opacity: product.inStock ? 1 : 0.4,
                            display: 'flex', alignItems: 'center', gap: 5
                          }}
                        >
                          {isInCart ? <><CheckCircle2 size={12} /> In Cart</> : <><Plus size={12} /> Add</>}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* ════════════════════ CART DRAWER ════════════════════ */}
      {isCartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100 }}>
          <div onClick={() => setIsCartOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} />
          <div style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: '100%', maxWidth: 420,
            background: 'linear-gradient(180deg, #0a1a36, #071228)', borderLeft: '1px solid rgba(96,165,250,0.12)',
            boxShadow: '-10px 0 40px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column',
            animation: 'store-slideIn 0.35s ease'
          }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 20px', borderBottom: '1px solid rgba(96,165,250,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(37,99,235,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShoppingCart size={16} color="#60a5fa" />
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 15, color: '#eff6ff', margin: 0 }}>Shopping Cart</h3>
                  <span style={{ fontSize: 11, color: 'rgba(191,219,254,0.4)' }}>{cartSummary.totalItems} items</span>
                </div>
              </div>
              <button onClick={() => setIsCartOpen(false)} style={{ background: 'rgba(255,255,255,0.04)', border: 'none', cursor: 'pointer', color: 'rgba(191,219,254,0.5)', width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={16} />
              </button>
            </div>

            {/* Savings banner */}
            {cartSummary.savings > 0 && (
              <div style={{ margin: '12px 16px 0', padding: '8px 14px', borderRadius: 10, background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)', display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#34d399', fontWeight: 600 }}>
                <BadgePercent size={14} /> You're saving ₹{cartSummary.savings}!
              </div>
            )}

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: 80 }}>
                  <ShoppingBag size={40} color="rgba(96,165,250,0.15)" style={{ marginBottom: 12 }} />
                  <p style={{ color: 'rgba(191,219,254,0.35)', fontSize: 14 }}>Your cart is empty</p>
                  <button onClick={() => setIsCartOpen(false)} style={{ background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.2)', color: '#60a5fa', padding: '8px 18px', borderRadius: 20, marginTop: 10, fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
                    Browse Medicines
                  </button>
                </div>
              ) : cart.map(item => {
                const isAyur = item.product.type === 'ayurvedic';
                return (
                  <div key={item.product.id} style={{ display: 'flex', gap: 12, padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(96,165,250,0.08)', transition: 'background 0.2s' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, flexShrink: 0, overflow: 'hidden', background: '#040d1a' }}>
                      <img 
                        src={isAyur ? '/ayurvedic_product.png' : '/allopathic_product.png'} 
                        alt={item.product.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 700, color: '#eff6ff', margin: '0 0 2px', lineHeight: 1.3 }}>{item.product.name}</h4>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#93c5fd', fontFamily: "'Syne',sans-serif", marginBottom: 8 }}>
                        ₹{item.product.price}
                        {item.product.discount > 0 && <span style={{ fontSize: 10, color: 'rgba(191,219,254,0.3)', textDecoration: 'line-through', marginLeft: 6 }}>₹{item.product.originalPrice}</span>}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button onClick={() => handleUpdateQuantity(item.product.id, -1)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', cursor: 'pointer', color: '#bfdbfe', width: 24, height: 24, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={12} /></button>
                        <span style={{ fontSize: 13, color: '#eff6ff', fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{item.quantity}</span>
                        <button onClick={() => handleUpdateQuantity(item.product.id, 1)} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', cursor: 'pointer', color: '#bfdbfe', width: 24, height: 24, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={12} /></button>
                        <span style={{ fontSize: 12, color: 'rgba(191,219,254,0.35)', marginLeft: 'auto' }}>= ₹{item.product.price * item.quantity}</span>
                      </div>
                    </div>
                    <button onClick={() => handleRemoveFromCart(item.product.id, item.product.name)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(239,68,68,0.4)', padding: 4, alignSelf: 'flex-start' }}
                      onMouseOver={e => e.currentTarget.style.color = '#ef4444'}
                      onMouseOut={e => e.currentTarget.style.color = 'rgba(239,68,68,0.4)'}
                    ><Trash2 size={14} /></button>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div style={{ padding: 18, borderTop: '1px solid rgba(96,165,250,0.1)', background: 'rgba(0,0,0,0.15)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'rgba(191,219,254,0.55)', marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal:</span>
                    <span style={{ color: '#bfdbfe', fontWeight: 600 }}>₹{cartSummary.subtotal}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Shipping:</span>
                    <span style={{ color: '#bfdbfe', fontWeight: 600 }}>{cartSummary.shipping === 0 ? <span style={{ color: '#34d399' }}>FREE</span> : `₹${cartSummary.shipping}`}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Tax (18% GST):</span>
                    <span style={{ color: '#bfdbfe', fontWeight: 600 }}>₹{cartSummary.tax}</span>
                  </div>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 8, marginTop: 4, display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, color: '#eff6ff' }}>
                    <span style={{ fontFamily: "'Syne',sans-serif" }}>Total:</span>
                    <span style={{ fontFamily: "'Syne',sans-serif", color: '#60a5fa' }}>₹{cartSummary.total}</span>
                  </div>
                </div>
                <button
                  onClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); setCheckoutStep(1); }}
                  style={{
                    width: '100%', padding: 13, border: 'none', borderRadius: 50,
                    background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff',
                    fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(16,185,129,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'none'}
                >
                  Proceed to Checkout <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ════════════════════ CHECKOUT MODAL ════════════════════ */}
      {isCheckoutOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div onClick={() => { if (checkoutStep !== 3) setIsCheckoutOpen(false); }} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(6px)' }} />
          <div style={{
            position: 'relative', width: '100%', maxWidth: 540, zIndex: 1, padding: 32,
            background: 'linear-gradient(180deg, #0d2243, #091932)', border: '1px solid rgba(96,165,250,0.18)', borderRadius: 24,
            maxHeight: '90vh', overflowY: 'auto', animation: 'store-fadeIn 0.3s ease',
            boxShadow: '0 30px 60px rgba(0,0,0,0.6)'
          }}>
            {checkoutStep !== 3 && (
              <button onClick={() => setIsCheckoutOpen(false)} style={{ position: 'absolute', right: 16, top: 16, background: 'rgba(255,255,255,0.04)', border: 'none', cursor: 'pointer', color: 'rgba(191,219,254,0.4)', width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={16} />
              </button>
            )}

            {/* Step indicators */}
            {checkoutStep !== 4 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 18, color: '#eff6ff', margin: '0 0 4px' }}>Secure Checkout</h3>
                  <p style={{ color: 'rgba(191,219,254,0.45)', fontSize: 12, margin: 0 }}>Step {checkoutStep === 3 ? 2 : checkoutStep} of 2</p>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[1, 2].map(step => (
                    <div key={step} style={{
                      width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700, transition: 'all 0.3s',
                      background: checkoutStep >= step ? 'linear-gradient(135deg, #2563eb, #3b82f6)' : 'rgba(255,255,255,0.05)',
                      color: checkoutStep >= step ? '#fff' : 'rgba(191,219,254,0.3)',
                      boxShadow: checkoutStep >= step ? '0 4px 12px rgba(37,99,235,0.3)' : 'none'
                    }}>{step}</div>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handlePlaceOrder}>
              {/* STEP 1: SHIPPING */}
              {checkoutStep === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <h4 style={{ fontSize: 13, fontWeight: 800, color: '#60a5fa', margin: 0, textTransform: 'uppercase' as const, letterSpacing: '0.05em' }}>
                    Shipping Information
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {[
                      { field: 'fullName' as const, label: 'FULL NAME', ph: 'John Doe', type: 'text' },
                      { field: 'phone' as const, label: 'PHONE', ph: '9876543210', type: 'tel' }
                    ].map(f => (
                      <div key={f.field} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontSize: 10, fontWeight: 700, color: 'rgba(191,219,254,0.45)', letterSpacing: '0.05em' }}>{f.label} *</label>
                        <input required type={f.type} value={shippingInfo[f.field]} onChange={e => handleShippingChange(f.field, e.target.value)} placeholder={f.ph}
                          style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(96,165,250,0.15)', borderRadius: 10, color: '#eff6ff', fontSize: 13, outline: 'none' }} />
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <label style={{ fontSize: 10, fontWeight: 700, color: 'rgba(191,219,254,0.45)', letterSpacing: '0.05em' }}>EMAIL *</label>
                    <input required type="email" value={shippingInfo.email} onChange={e => handleShippingChange('email', e.target.value)} placeholder="john@example.com"
                      style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(96,165,250,0.15)', borderRadius: 10, color: '#eff6ff', fontSize: 13, outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <label style={{ fontSize: 10, fontWeight: 700, color: 'rgba(191,219,254,0.45)', letterSpacing: '0.05em' }}>DELIVERY ADDRESS *</label>
                    <textarea required rows={2} value={shippingInfo.address} onChange={e => handleShippingChange('address', e.target.value)} placeholder="Street, apartment..."
                      style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(96,165,250,0.15)', borderRadius: 10, color: '#eff6ff', fontSize: 13, outline: 'none', resize: 'none' }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {[
                      { field: 'city' as const, label: 'CITY', ph: 'Mumbai' },
                      { field: 'zipCode' as const, label: 'ZIP CODE', ph: '400001' }
                    ].map(f => (
                      <div key={f.field} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <label style={{ fontSize: 10, fontWeight: 700, color: 'rgba(191,219,254,0.45)', letterSpacing: '0.05em' }}>{f.label} *</label>
                        <input required type="text" value={shippingInfo[f.field]} onChange={e => handleShippingChange(f.field, e.target.value)} placeholder={f.ph}
                          style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(96,165,250,0.15)', borderRadius: 10, color: '#eff6ff', fontSize: 13, outline: 'none' }} />
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                    <button type="submit" style={{ padding: '10px 24px', border: 'none', borderRadius: 20, background: 'linear-gradient(135deg, #2563eb, #3b82f6)', color: '#fff', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                      Continue <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: PAYMENT */}
              {checkoutStep === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <h4 style={{ fontSize: 13, fontWeight: 800, color: '#34d399', margin: 0, textTransform: 'uppercase' as const, letterSpacing: '0.05em' }}>
                    Payment Method
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {[
                      { id: 'card' as const, name: 'Card', icon: <CreditCard size={15} /> },
                      { id: 'upi' as const, name: 'UPI', icon: <Smartphone size={15} /> },
                      { id: 'wallet' as const, name: 'Wallet', icon: <Wallet size={15} /> },
                      { id: 'netbanking' as const, name: 'Net Banking', icon: <Landmark size={15} /> }
                    ].map(m => (
                      <div key={m.id} onClick={() => setPaymentMethod(m.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 12,
                          background: paymentMethod === m.id ? 'rgba(52,211,153,0.08)' : 'rgba(255,255,255,0.025)',
                          border: `1px solid ${paymentMethod === m.id ? 'rgba(52,211,153,0.4)' : 'rgba(96,165,250,0.08)'}`,
                          color: paymentMethod === m.id ? '#34d399' : 'rgba(191,219,254,0.5)', cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}>
                        {m.icon} <span style={{ fontSize: 12, fontWeight: 600 }}>{m.name}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: 14, borderRadius: 12, background: 'rgba(0,0,0,0.15)', border: '1px solid rgba(255,255,255,0.03)' }}>
                    {paymentMethod === 'card' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <label style={{ fontSize: 10, color: 'rgba(191,219,254,0.4)', fontWeight: 600 }}>CARD NUMBER</label>
                          <input type="text" value={cardDetails.cardNumber} onChange={e => setCardDetails(p => ({ ...p, cardNumber: e.target.value }))} style={{ padding: '8px 10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(96,165,250,0.12)', borderRadius: 8, color: '#eff6ff', fontSize: 13, outline: 'none' }} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 10, color: 'rgba(191,219,254,0.4)', fontWeight: 600 }}>EXPIRY</label>
                            <input type="text" value={cardDetails.expiry} onChange={e => setCardDetails(p => ({ ...p, expiry: e.target.value }))} style={{ padding: '8px 10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(96,165,250,0.12)', borderRadius: 8, color: '#eff6ff', fontSize: 13, outline: 'none' }} />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 10, color: 'rgba(191,219,254,0.4)', fontWeight: 600 }}>CVV</label>
                            <input type="password" value={cardDetails.cvv} onChange={e => setCardDetails(p => ({ ...p, cvv: e.target.value }))} style={{ padding: '8px 10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(96,165,250,0.12)', borderRadius: 8, color: '#eff6ff', fontSize: 13, outline: 'none' }} />
                          </div>
                        </div>
                      </div>
                    )}
                    {paymentMethod === 'upi' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label style={{ fontSize: 10, color: 'rgba(191,219,254,0.4)', fontWeight: 600 }}>UPI ID</label>
                        <input type="text" value={upiId} onChange={e => setUpiId(e.target.value)} style={{ padding: '8px 10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(96,165,250,0.12)', borderRadius: 8, color: '#eff6ff', fontSize: 13, outline: 'none' }} />
                      </div>
                    )}
                    {(paymentMethod === 'wallet' || paymentMethod === 'netbanking') && (
                      <p style={{ color: 'rgba(191,219,254,0.4)', fontSize: 12, margin: 0, textAlign: 'center', padding: '10px 0' }}>
                        Redirect simulator enabled. You will be redirected on payment.
                      </p>
                    )}
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 12, padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: 'rgba(191,219,254,0.5)' }}>Total:</span>
                      <span style={{ fontSize: 20, fontWeight: 800, color: '#34d399', fontFamily: "'Syne',sans-serif" }}>₹{cartSummary.total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                    <button type="button" onClick={() => setCheckoutStep(1)} style={{ padding: '10px 20px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, background: 'transparent', color: 'rgba(191,219,254,0.5)', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                      Back
                    </button>
                    <button type="submit" style={{ padding: '10px 24px', border: 'none', borderRadius: 20, background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 4px 15px rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Shield size={13} /> Pay Now
                    </button>
                  </div>
                </div>
              )}
            </form>

            {/* STEP 3: PROCESSING */}
            {checkoutStep === 3 && (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <Loader2 size={44} color="#34d399" style={{ animation: 'ayur-spin 1s linear infinite', margin: '0 auto 20px', display: 'block' }} />
                <h4 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: '#eff6ff', marginBottom: 8 }}>Processing Payment...</h4>
                <p style={{ color: 'rgba(191,219,254,0.45)', fontSize: 13, margin: 0 }}>{processingStepText}</p>
              </div>
            )}

            {/* STEP 4: SUCCESS */}
            {checkoutStep === 4 && (
              <div style={{ textAlign: 'center', padding: '10px 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(16,185,129,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <CheckCircle2 size={32} color="#10b981" />
                </div>
                <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: '#eff6ff', marginBottom: 8 }}>Order Confirmed!</h3>
                <p style={{ color: 'rgba(191,219,254,0.45)', fontSize: 13, marginBottom: 24 }}>
                  Your order has been successfully placed and is being processed.
                </p>

                <div style={{ textAlign: 'left', padding: 18, borderRadius: 16, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.04)', marginBottom: 24 }}>
                  <h4 style={{ fontSize: 11, fontWeight: 800, color: '#60a5fa', margin: '0 0 12px', letterSpacing: '0.05em' }}>TRANSACTION DETAILS</h4>
                  {[
                    { l: 'Order ID', v: orderId, c: '#bfdbfe' },
                    { l: 'Status', v: 'SUCCESSFUL (MOCK)', c: '#34d399' },
                    { l: 'Customer', v: shippingInfo.fullName, c: '#bfdbfe' },
                    { l: 'Delivery', v: `${shippingInfo.address}, ${shippingInfo.city} - ${shippingInfo.zipCode}`, c: '#bfdbfe' },
                  ].map((r, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, fontSize: 12, color: 'rgba(191,219,254,0.55)', marginBottom: i < 3 ? 6 : 0, ...(i === 3 ? { borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 8, marginTop: 4 } : {}) }}>
                      <span>{r.l}:</span>
                      <span style={{ color: r.c, fontWeight: 600, textAlign: 'right', maxWidth: 220 }}>{r.v}</span>
                    </div>
                  ))}
                </div>

                <button onClick={() => setIsCheckoutOpen(false)} style={{ padding: '12px 32px', border: 'none', borderRadius: 50, background: 'linear-gradient(135deg, #2563eb, #3b82f6)', color: '#fff', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, cursor: 'pointer', boxShadow: '0 4px 15px rgba(37,99,235,0.3)', transition: 'transform 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'none'}
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
  
};
