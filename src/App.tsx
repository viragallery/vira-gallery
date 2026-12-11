import React, { useState, useEffect, useRef, useCallback } from 'react';

// ===== TYPES =====
interface Product {
  id: number;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  oldPrice: number | null;
  discount: number;
  image: string;
  specs: string[];
  description: string;
  dimensions: string;
  material: string;
  weight: string;
}

interface CartItem extends Product {
  quantity: number;
}

// ===== DATA =====
const products: Product[] = [
  {
    id: 1,
    name: 'چراغ آویز مینیمال آرک',
    category: 'lighting',
    categoryLabel: 'نورپردازی معماری',
    price: 4850000,
    oldPrice: 5900000,
    discount: 18,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=500&q=80',
    specs: ['LED 24W', 'آلومینیوم', 'CRI 95+'],
    description: 'چراغ آویز مینیمال آرک با طراحی منحنی الهام‌گرفته از معماری مدرن، نور یکنواخت و بدون سایه ایجاد می‌کند. بدنه آلومینیومی آنودایز شده با پوشش مات.',
    dimensions: '۱۲۰ × ۸ × ۸ سانتی‌متر',
    material: 'آلومینیوم ۶۰۶۳ آنودایز',
    weight: '۱.۸ کیلوگرم'
  },
  {
    id: 2,
    name: 'پنل نوری خطی اِلِمنت',
    category: 'lighting',
    categoryLabel: 'نورپردازی معماری',
    price: 3200000,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500&q=80',
    specs: ['LED 18W', 'خطی', '۳۰۰۰K'],
    description: 'پنل نوری خطی المنت با قابلیت نصب توکار و روکار، مناسب برای فضاهای اداری و مسکونی مدرن. پخش نور یکنواخت ۱۲۰ درجه.',
    dimensions: '۱۰۰ × ۵ × ۳ سانتی‌متر',
    material: 'آلومینیوم + پلی‌کربنات',
    weight: '۰.۹ کیلوگرم'
  },
  {
    id: 3,
    name: 'اسپات‌لایت چرخشی نوا',
    category: 'lighting',
    categoryLabel: 'نورپردازی معماری',
    price: 2100000,
    oldPrice: 2600000,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80',
    specs: ['COB 12W', 'چرخش ۳۵۰°', 'دیمِر'],
    description: 'اسپات‌لایت چرخشی نوا با قابلیت چرخش ۳۵۰ درجه و تنظیم زاویه تابش. مناسب برای نورپردازی تأکیدی آثار هنری و المان‌های دکوراتیو.',
    dimensions: '۸ × ۸ × ۱۵ سانتی‌متر',
    material: 'آلومینیوم دایکست',
    weight: '۰.۶ کیلوگرم'
  },
  {
    id: 4,
    name: 'ارگانایزر میز مگنتیک',
    category: 'desk',
    categoryLabel: 'تجهیزات میز کار مینیمال',
    price: 1650000,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=500&q=80',
    specs: ['مگنتی', 'چوب گردو', 'چندبخشی'],
    description: 'ارگانایزر میز مگنتیک با ترکیب چوب گردوی طبیعی و فلز برنجی. سیستم اتصال مگنتی برای تغییر چیدمان دلخواه.',
    dimensions: '۳۵ × ۱۲ × ۸ سانتی‌متر',
    material: 'چوب گردو + برنج',
    weight: '۰.۷ کیلوگرم'
  },
  {
    id: 5,
    name: 'پایه لپ‌تاپ ارگونومیک',
    category: 'desk',
    categoryLabel: 'تجهیزات میز کار مینیمال',
    price: 2800000,
    oldPrice: 3400000,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80',
    specs: ['آلومینیوم', 'قابل تنظیم', 'تاشو'],
    description: 'پایه لپ‌تاپ ارگونومیک CNC شده از یک بلوک آلومینیوم. ۶ حالت ارتفاع قابل تنظیم با مکانیزم قفل مغناطیسی.',
    dimensions: '۲۵ × ۲۳ × ۱۵ سانتی‌متر',
    material: 'آلومینیوم ۶۰۶۱ CNC',
    weight: '۱.۲ کیلوگرم'
  },
  {
    id: 6,
    name: 'چراغ مطالعه مفصلی',
    category: 'desk',
    categoryLabel: 'تجهیزات میز کار مینیمال',
    price: 3950000,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1534269428315-432ba45653e8?w=500&q=80',
    specs: ['LED 10W', 'DIM', 'USB-C'],
    description: 'چراغ مطالعه مفصلی با بازوهای مفصلی ۳۶۰ درجه و کنترل لمسی شدت نور. پورت USB-C برای شارژ دستگاه‌ها.',
    dimensions: '۴۵ × ۱۵ × ۴۰ سانتی‌متر',
    material: 'آلومینیوم + ABS',
    weight: '۱.۵ کیلوگرم'
  },
  {
    id: 7,
    name: 'اسپیکر مانیتور استودیویی',
    category: 'audio',
    categoryLabel: 'صوتی و استودیویی',
    price: 12500000,
    oldPrice: 14800000,
    discount: 15,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&q=80',
    specs: ['50W RMS', 'بلوتوث 5.3', 'Hi-Res'],
    description: 'اسپیکر مانیتور استودیویی با درایور ۵ اینچی Kevlar و تیوتر Ribbon. پاسخ فرکانسی ۴۵Hz تا ۳۵kHz.',
    dimensions: '۲۰ × ۲۸ × ۲۵ سانتی‌متر',
    material: 'MDF + روکش ونیر',
    weight: '۵.۸ کیلوگرم'
  },
  {
    id: 8,
    name: 'هدفون بی‌سیم آئورا',
    category: 'audio',
    categoryLabel: 'صوتی و استودیویی',
    price: 8900000,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    specs: ['ANC', '40h باتری', 'LDAC'],
    description: 'هدفون بی‌سیم آئورا با قابلیت حذف نویز فعال و درایور ۴۰mm بریلیومی. پشتیبانی از کدک LDAC برای کیفیت صدای Hi-Res.',
    dimensions: '۱۹ × ۱۷ × ۸ سانتی‌متر',
    material: 'آلومینیوم + چرم پروتئینی',
    weight: '۰.۲۸ کیلوگرم'
  },
  {
    id: 9,
    name: 'میکروفون کاندنسر USB',
    category: 'audio',
    categoryLabel: 'صوتی و استودیویی',
    price: 5600000,
    oldPrice: 6200000,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&q=80',
    specs: ['24bit/96kHz', 'USB-C', 'کاردیوید'],
    description: 'میکروفون کاندنسر USB با دیافراگم بزرگ ۱ اینچی و تبدیل آنالوگ به دیجیتال داخلی. مناسب ضبط حرفه‌ای صدا.',
    dimensions: '۶ × ۶ × ۱۸ سانتی‌متر',
    material: 'آلومینیوم + مش فولادی',
    weight: '۰.۵ کیلوگرم'
  },
  {
    id: 10,
    name: 'ساعت رومیزی اینفینیتی',
    category: 'accessory',
    categoryLabel: 'اکسسوری لوکس',
    price: 4200000,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fd4b86?w=500&q=80',
    specs: ['مکانیکی', 'شیشه معدنی', 'LED'],
    description: 'ساعت رومیزی اینفینیتی با طراحی حلقه‌ای بی‌پایان و نمایشگر LED مخفی. مکانیزم سوئیس با موتور بی‌صدا.',
    dimensions: '۱۵ × ۱۵ × ۵ سانتی‌متر',
    material: 'استیل ۳۱۶L + شیشه',
    weight: '۰.۹ کیلوگرم'
  },
  {
    id: 11,
    name: 'جا کلیدی دیواری مگنتیک',
    category: 'accessory',
    categoryLabel: 'اکسسوری لوکس',
    price: 890000,
    oldPrice: 1100000,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&q=80',
    specs: ['مگنت N52', 'چوب بلوط', 'دیواری'],
    description: 'جا کلیدی دیواری مگنتیک با آهنربای نئودیمیوم N52 و پایه چوب بلوط طبیعی. طراحی مینیمال و کاربردی.',
    dimensions: '۲۰ × ۶ × ۳ سانتی‌متر',
    material: 'چوب بلوط + نئودیمیوم',
    weight: '۰.۳ کیلوگرم'
  },
  {
    id: 12,
    name: 'گلدان هوشمند لومینا',
    category: 'accessory',
    categoryLabel: 'اکسسوری لوکس',
    price: 3400000,
    oldPrice: null,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80',
    specs: ['سنسور رطوبت', 'LED رشد', 'وای‌فای'],
    description: 'گلدان هوشمند لومینا با سنسور رطوبت خاک، نور رشد LED و اپلیکیشن اختصاصی. مناسب نگهداری گیاهان آپارتمانی.',
    dimensions: '۱۸ × ۱۸ × ۲۲ سانتی‌متر',
    material: 'سرامیک مات + ABS',
    weight: '۱.۱ کیلوگرم'
  }
];

// ===== HELPERS =====
function toPersianNum(num: number | string): string {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  return num.toString().replace(/\d/g, d => persianDigits[parseInt(d)]);
}

function formatPrice(price: number): string {
  return toPersianNum(price.toLocaleString('en'));
}

// ===== MAIN APP =====
export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [currentSort, setCurrentSort] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [studioProduct, setStudioProduct] = useState<Product | null>(null);
  const [studioLight, setStudioLight] = useState('warm');
  const [studioRotation, setStudioRotation] = useState({ x: 0, y: 0 });
  const [studioScale, setStudioScale] = useState(1);
  const [toast, setToast] = useState('');
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const viewportRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setNavbarScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse parallax for hero
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection observer for fade-in
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [currentFilter, currentSort]);

  // Toast auto-hide
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Close search on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.nav-search')) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  // Filtered and sorted products
  const filteredProducts = products
    .filter(p => currentFilter === 'all' || p.category === currentFilter)
    .sort((a, b) => {
      if (currentSort === 'price-asc') return a.price - b.price;
      if (currentSort === 'price-desc') return b.price - a.price;
      if (currentSort === 'name') return a.name.localeCompare(b.name, 'fa');
      return 0;
    });

  // Search results
  const searchResults = searchQuery.length >= 2
    ? products.filter(p => p.name.includes(searchQuery) || p.categoryLabel.includes(searchQuery))
    : [];

  // Cart functions
  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setToast(`${product.name} به سبد خرید اضافه شد`);
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Studio functions
  const openStudio = (product: Product) => {
    setStudioProduct(product);
    setStudioRotation({ x: 0, y: 0 });
    setStudioScale(1);
    setStudioLight('warm');
  };

  const closeStudio = () => {
    setStudioProduct(null);
  };

  // Studio drag handlers
  const handleStudioMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleStudioMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastMouse.current.x;
    const dy = e.clientY - lastMouse.current.y;
    setStudioRotation(prev => ({
      x: Math.max(-45, Math.min(45, prev.x - dy * 0.5)),
      y: prev.y + dx * 0.5
    }));
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleStudioMouseUp = () => {
    isDragging.current = false;
  };

  // Touch handlers for studio
  const handleStudioTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    lastMouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleStudioTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const dx = e.touches[0].clientX - lastMouse.current.x;
    const dy = e.touches[0].clientY - lastMouse.current.y;
    setStudioRotation(prev => ({
      x: Math.max(-45, Math.min(45, prev.x - dy * 0.5)),
      y: prev.y + dx * 0.5
    }));
    lastMouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleStudioTouchEnd = () => {
    isDragging.current = false;
  };

  // Spotlight effect
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mouse-x', x + '%');
    e.currentTarget.style.setProperty('--mouse-y', y + '%');
  };

  return (
    <div dir="rtl" style={{ fontFamily: "'Vazirmatn', sans-serif" }}>
      {/* Google Font */}
      <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />

      {/* NAVBAR */}
      <nav className={`navbar ${navbarScrolled ? 'scrolled' : ''}`}>
        <a href="#" className="flex items-center gap-3 no-underline">
          <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
            <rect x="2" y="2" width="36" height="36" rx="10" stroke="#D4AF37" strokeWidth="1.5"/>
            <path d="M12 14L20 28L28 14" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="20" cy="12" r="2" fill="#D4AF37"/>
          </svg>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-[#D4AF37]">گالری ویرا</span>
            <span className="text-[10px] text-[#71717A] font-light tracking-[2px]">VIRA STUDIO</span>
          </div>
        </a>

        <ul className="nav-menu flex items-center gap-8 list-none">
          <li><a href="#products" className="no-underline text-[#A1A1AA] text-sm font-normal hover:text-[#D4AF37] transition-colors">محصولات</a></li>
          <li><a href="#products" className="no-underline text-[#A1A1AA] text-sm font-normal hover:text-[#D4AF37] transition-colors">نورپردازی</a></li>
          <li><a href="#products" className="no-underline text-[#A1A1AA] text-sm font-normal hover:text-[#D4AF37] transition-colors">صوتی</a></li>
          <li><a href="#engineering" className="no-underline text-[#A1A1AA] text-sm font-normal hover:text-[#D4AF37] transition-colors">مهندسی ساخت</a></li>
          <li><a href="#contact" className="no-underline text-[#A1A1AA] text-sm font-normal hover:text-[#D4AF37] transition-colors">تماس</a></li>
        </ul>

        <div className="flex items-center gap-4">
          <div className="nav-search relative">
            <input
              type="text"
              placeholder="جستجوی محصول..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setSearchOpen(true); }}
              onFocus={() => setSearchOpen(true)}
              className="bg-white/5 border border-white/8 rounded-xl py-2 px-4 text-[#FAFAFA] text-[13px] w-[200px] transition-all focus:outline-none focus:border-[#D4AF37] focus:w-[260px] focus:bg-white/8 placeholder:text-[#71717A]"
              style={{ fontFamily: "'Vazirmatn', sans-serif" }}
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
            </span>
            {searchOpen && searchResults.length > 0 && (
              <div className="search-results active">
                {searchResults.map(p => (
                  <div key={p.id} className="search-result-item" onClick={() => { openStudio(p); setSearchOpen(false); setSearchQuery(''); }}>
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <div className="text-[13px] font-medium">{p.name}</div>
                      <div className="text-[12px] text-[#D4AF37]">{formatPrice(p.price)} تومان</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {searchOpen && searchQuery.length >= 2 && searchResults.length === 0 && (
              <div className="search-results active">
                <div className="p-4 text-center text-[#71717A] text-[13px]">محصولی یافت نشد</div>
              </div>
            )}
          </div>

          <button
            onClick={() => setToast('لیست علاقه‌مندی‌ها به زودی فعال می‌شود')}
            className="relative w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center cursor-pointer transition-all hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#A1A1AA]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full bg-[#D4AF37] text-[#09090B] text-[10px] font-bold flex items-center justify-center">
              {toPersianNum(wishlist.length)}
            </span>
          </button>

          <button
            onClick={() => setCartOpen(true)}
            className="relative w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center cursor-pointer transition-all hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#A1A1AA]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full bg-[#D4AF37] text-[#09090B] text-[10px] font-bold flex items-center justify-center">
              {toPersianNum(cartCount)}
            </span>
          </button>
        </div>
      </nav>

      {/* CART DRAWER */}
      <div className={`cart-overlay ${cartOpen ? 'active' : ''}`} onClick={() => setCartOpen(false)} />
      <div className={`cart-drawer ${cartOpen ? 'active' : ''}`}>
        <div className="p-6 border-b border-white/6 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#D4AF37]">🛒 سبد خرید</h3>
          <button
            onClick={() => setCartOpen(false)}
            className="w-9 h-9 rounded-[10px] bg-white/5 border-none text-[#A1A1AA] cursor-pointer flex items-center justify-center text-lg transition-all hover:bg-red-500/10 hover:text-red-500"
          >✕</button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-[#71717A]">
              <svg className="mx-auto mb-4 opacity-30" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <p>سبد خرید شما خالی است</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-3 py-4 border-b border-white/4">
                <div className="w-16 h-16 rounded-[10px] overflow-hidden bg-[#09090B]">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="text-[13px] font-medium mb-1">{item.name}</h4>
                  <span className="text-sm font-bold text-[#D4AF37]">{formatPrice(item.price)} تومان × {toPersianNum(item.quantity)}</span>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-transparent border-none text-[#71717A] cursor-pointer text-base transition-colors hover:text-red-500"
                >✕</button>
              </div>
            ))
          )}
        </div>
        <div className="p-6 border-t border-white/6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[#A1A1AA] text-sm">جمع کل:</span>
            <span className="text-xl font-extrabold text-[#D4AF37]">{formatPrice(cartTotal)} تومان</span>
          </div>
          <button className="w-full py-3.5 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B8960C] text-[#09090B] text-[15px] font-bold border-none cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(212,175,55,0.3)]" style={{ fontFamily: "'Vazirmatn', sans-serif" }}>
            تکمیل خرید
          </button>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div
          className="hero-glow"
          style={{ transform: `translate(calc(-50% + ${mousePos.x}px), calc(-50% + ${mousePos.y}px))` }}
        />
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 6}s`
              }}
            />
          ))}
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <span className="text-[13px] text-[#D4AF37] font-medium">مجموعه جدید ۱۴۰۳</span>
          </div>
          <h1 className="hero-title">
            طراحی فضا با<br />
            <span className="highlight">نور و متریال</span>
          </h1>
          <p className="hero-desc">
            مجموعه‌ای بی‌نظیر از تجهیزات مدرن، نورپردازی معماری و گجت‌های مینیمال — طراحی شده برای فضاهایی که الهام‌بخش هستند.
          </p>
          <div className="hero-actions">
            <a href="#products" className="py-3.5 px-9 rounded-[14px] bg-gradient-to-br from-[#D4AF37] to-[#B8960C] text-[#09090B] text-[15px] font-bold no-underline transition-all hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(212,175,55,0.3)]">
              مشاهده محصولات
            </a>
            <a href="#engineering" className="py-3.5 px-9 rounded-[14px] bg-white/5 border border-white/10 text-[#FAFAFA] text-[15px] font-medium no-underline transition-all hover:bg-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37]">
              مهندسی ساخت
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="py-24 px-10 max-w-[1400px] mx-auto" id="products">
        <div className="section-header text-center mb-16 fade-in">
          <h2 className="text-4xl font-extrabold mb-3">محصولات <span className="text-[#D4AF37]">ویژه</span></h2>
          <p className="text-[#A1A1AA] text-base font-light">منتخبی از برترین تجهیزات مدرن و نورپردازی حرفه‌ای</p>
        </div>

        <div className="flex items-center justify-center gap-3 mb-12 flex-wrap fade-in">
          {[
            { key: 'all', label: 'همه محصولات' },
            { key: 'lighting', label: 'نورپردازی معماری' },
            { key: 'desk', label: 'تجهیزات میز کار' },
            { key: 'audio', label: 'صوتی و استودیویی' },
            { key: 'accessory', label: 'اکسسوری لوکس' }
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setCurrentFilter(f.key)}
              className={`py-2.5 px-6 rounded-full text-[13px] font-medium cursor-pointer transition-all border ${
                currentFilter === f.key
                  ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]'
                  : 'bg-white/4 border border-white/8 text-[#A1A1AA] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
              style={{ fontFamily: "'Vazirmatn', sans-serif" }}
            >
              {f.label}
            </button>
          ))}
          <select
            value={currentSort}
            onChange={(e) => setCurrentSort(e.target.value)}
            className="py-2.5 px-5 rounded-full bg-white/4 border border-white/8 text-[#A1A1AA] text-[13px] cursor-pointer"
            style={{ fontFamily: "'Vazirmatn', sans-serif", direction: 'rtl' }}
          >
            <option value="default">مرتب‌سازی</option>
            <option value="price-asc">ارزان‌ترین</option>
            <option value="price-desc">گران‌ترین</option>
            <option value="name">نام محصول</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="product-card"
              onMouseMove={handleCardMouseMove}
            >
              <div className="product-card-spotlight" />
              <div className="product-img-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                {product.discount > 0 && (
                  <span className="product-badge">{toPersianNum(product.discount)}٪ تخفیف</span>
                )}
                <button
                  className="product-3d-btn"
                  onClick={(e) => { e.stopPropagation(); openStudio(product); }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                  </svg>
                  دید سه‌بعدی
                </button>
              </div>
              <div className="p-5 relative z-[2]">
                <div className="text-[11px] text-[#D4AF37] font-medium mb-2 uppercase tracking-wider">{product.categoryLabel}</div>
                <h3 className="text-base font-bold mb-2 leading-relaxed">{product.name}</h3>
                <div className="flex gap-3 mb-4 flex-wrap">
                  {product.specs.map((spec, i) => (
                    <span key={i} className="text-[11px] text-[#71717A] py-1 px-2.5 rounded-md bg-white/4">{spec}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    {product.oldPrice && (
                      <span className="text-xs text-[#71717A] line-through">{formatPrice(product.oldPrice)} تومان</span>
                    )}
                    <span className="text-lg font-extrabold text-[#D4AF37]">
                      {formatPrice(product.price)} <span className="text-xs font-normal text-[#A1A1AA]">تومان</span>
                    </span>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    className="w-[42px] h-[42px] rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] cursor-pointer flex items-center justify-center transition-all hover:bg-[#D4AF37] hover:text-[#09090B]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ENGINEERING SECTION */}
      <section className="py-24 px-10" id="engineering" style={{ background: 'linear-gradient(180deg, #09090B 0%, rgba(24,24,27,0.5) 50%, #09090B 100%)' }}>
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl font-extrabold mb-3">مهندسی و <span className="text-[#D4AF37]">متریال ساخت</span></h2>
          <p className="text-[#A1A1AA] text-base font-light">تعهد ما به کیفیت در هر جزئیات محصول</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1200px] mx-auto">
          {[
            {
              icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
              title: 'آلیاژ آلومینیوم برس‌خورده',
              desc: 'استفاده از آلیاژ درجه یک آلومینیوم با پوشش آنودایز مقاوم در برابر خط و خش'
            },
            {
              icon: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
              title: 'عمر مفید ۵۰,۰۰۰ ساعت',
              desc: 'LED‌های با بازدهی بالا و درایورهای حرفه‌ای با ضمانت ۵ ساله'
            },
            {
              icon: <><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></>,
              title: 'طراحی بصری دقیق',
              desc: 'هر محصول با نرم‌افزارهای مهندسی سه‌بعدی طراحی و با پرینتر CNC ساخته می‌شود'
            },
            {
              icon: <><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></>,
              title: 'شیشه بوروسیلیکات',
              desc: 'استفاده از شیشه مقاوم حرارتی با ضریب انتقال نور بالا و پوشش ضد بازتاب'
            }
          ].map((item, i) => (
            <div key={i} className="engineering-card fade-in">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#D4AF37]/8 flex items-center justify-center text-[#D4AF37]">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  {item.icon}
                </svg>
              </div>
              <h3 className="text-base font-bold mb-2.5">{item.title}</h3>
              <p className="text-[13px] text-[#71717A] leading-[1.9]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-20 pb-8 px-10 border-t border-white/6 bg-[#18181B]" id="contact">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-[1200px] mx-auto mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
                <rect x="2" y="2" width="36" height="36" rx="10" stroke="#D4AF37" strokeWidth="1.5"/>
                <path d="M12 14L20 28L28 14" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="20" cy="12" r="2" fill="#D4AF37"/>
              </svg>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold text-[#D4AF37]">گالری ویرا</span>
                <span className="text-[10px] text-[#71717A] font-light tracking-[2px]">VIRA STUDIO</span>
              </div>
            </div>
            <p className="text-[#71717A] text-[13px] leading-[2]">
              گالری ویرا، مرجع تخصصی تجهیزات مدرن، نورپردازی معماری و گجت‌های مینیمال لوکس. ما با ترکیب هنر و مهندسی، محصولاتی خلق می‌کنیم که فضا را متحول می‌کنند.
            </p>
            <div className="flex gap-3 mt-5">
              {['نماد اعتماد', 'نشان کیفیت', 'ضمانت اصالت'].map((badge, i) => (
                <div key={i} className="w-[60px] h-[60px] rounded-xl bg-white/4 border border-white/8 flex items-center justify-center text-[#71717A] text-[10px] text-center p-1">
                  {badge}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#D4AF37] mb-5">دسترسی سریع</h4>
            <ul className="list-none">
              {['صفحه اصلی', 'محصولات', 'درباره ما', 'بلاگ', 'سوالات متداول'].map((item, i) => (
                <li key={i} className="mb-2.5">
                  <a href="#" className="text-[#71717A] no-underline text-[13px] hover:text-[#D4AF37] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#D4AF37] mb-5">دسته‌بندی‌ها</h4>
            <ul className="list-none">
              {['نورپردازی معماری', 'تجهیزات میز کار', 'تجهیزات صوتی', 'اکسسوری لوکس'].map((item, i) => (
                <li key={i} className="mb-2.5">
                  <a href="#" className="text-[#71717A] no-underline text-[13px] hover:text-[#D4AF37] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#D4AF37] mb-5">تماس با ما</h4>
            <ul className="list-none">
              <li className="mb-2.5"><span className="text-[#71717A] text-[13px]">📞 ۰۲۱-۸۸۷۷۶۶۵۵</span></li>
              <li className="mb-2.5"><span className="text-[#71717A] text-[13px]">📧 info@virastudio.ir</span></li>
              <li className="mb-2.5"><span className="text-[#71717A] text-[13px]">📍 تهران، خیابان ولیعصر</span></li>
              <li className="mb-2.5"><span className="text-[#71717A] text-[13px]">🕐 شنبه تا پنج‌شنبه ۹-۱۸</span></li>
            </ul>
          </div>
        </div>
        <div className="text-center pt-8 border-t border-white/4 max-w-[1200px] mx-auto">
          <p className="text-[#71717A] text-xs">© ۱۴۰۳ گالری ویرا — تمامی حقوق محفوظ است. طراحی و توسعه با ❤️</p>
        </div>
      </footer>

      {/* 3D STUDIO MODAL */}
      <div className={`studio-modal ${studioProduct ? 'active' : ''}`}>
        {studioProduct && (
          <div className="studio-container">
            <div
              ref={viewportRef}
              className="studio-viewport"
              onMouseDown={handleStudioMouseDown}
              onMouseMove={handleStudioMouseMove}
              onMouseUp={handleStudioMouseUp}
              onMouseLeave={handleStudioMouseUp}
              onTouchStart={handleStudioTouchStart}
              onTouchMove={handleStudioTouchMove}
              onTouchEnd={handleStudioTouchEnd}
            >
              <div className={`studio-lighting-overlay ${studioLight}`} />
              <div
                className="studio-product"
                style={{
                  transform: `perspective(1000px) rotateX(${studioRotation.x}deg) rotateY(${studioRotation.y}deg) scale(${studioScale})`
                }}
              >
                <img src={studioProduct.image} alt={studioProduct.name} />
              </div>

              {/* Close button */}
              <button
                onClick={closeStudio}
                className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-[#09090B]/80 backdrop-blur-lg border border-white/8 text-[#A1A1AA] cursor-pointer flex items-center justify-center text-xl transition-all hover:bg-red-500/10 hover:border-red-500 hover:text-red-500 z-10"
              >✕</button>

              {/* Zoom controls */}
              <div className="absolute top-6 left-6 flex flex-col gap-1">
                <button
                  onClick={() => setStudioScale(s => Math.min(3, s * 1.2))}
                  className="w-9 h-9 rounded-[10px] bg-[#09090B]/80 backdrop-blur-lg border border-white/8 text-[#A1A1AA] cursor-pointer flex items-center justify-center text-base transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >+</button>
                <button
                  onClick={() => setStudioScale(s => Math.max(0.5, s * 0.8))}
                  className="w-9 h-9 rounded-[10px] bg-[#09090B]/80 backdrop-blur-lg border border-white/8 text-[#A1A1AA] cursor-pointer flex items-center justify-center text-base transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >−</button>
                <button
                  onClick={() => { setStudioRotation({ x: 0, y: 0 }); setStudioScale(1); }}
                  className="w-9 h-9 rounded-[10px] bg-[#09090B]/80 backdrop-blur-lg border border-white/8 text-[#A1A1AA] cursor-pointer flex items-center justify-center text-base transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >⟲</button>
              </div>

              {/* Lighting controls */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 p-2 rounded-[14px] bg-[#09090B]/80 backdrop-blur-lg border border-white/8">
                {[
                  { mode: 'day', label: '☀️ نور روز' },
                  { mode: 'warm', label: '🔥 نور گرم' },
                  { mode: 'dark', label: '🌙 تاریک' }
                ].map(l => (
                  <button
                    key={l.mode}
                    onClick={() => setStudioLight(l.mode)}
                    className={`py-2 px-4 rounded-lg text-[12px] cursor-pointer transition-all border flex items-center gap-1.5 ${
                      studioLight === l.mode
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37]'
                        : 'bg-white/5 border-white/8 text-[#A1A1AA] hover:bg-[#D4AF37]/15 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                    }`}
                    style={{ fontFamily: "'Vazirmatn', sans-serif" }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Info Panel */}
            <div className="studio-info-panel">
              <h2 className="text-[22px] font-extrabold mb-2">{studioProduct.name}</h2>
              <p className="text-[13px] text-[#D4AF37] mb-6">{studioProduct.categoryLabel}</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-xl bg-white/3 border border-white/6">
                  <label className="text-[11px] text-[#71717A] block mb-1">ابعاد</label>
                  <span className="text-sm font-semibold">{studioProduct.dimensions}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/3 border border-white/6">
                  <label className="text-[11px] text-[#71717A] block mb-1">متریال</label>
                  <span className="text-sm font-semibold">{studioProduct.material}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/3 border border-white/6">
                  <label className="text-[11px] text-[#71717A] block mb-1">وزن</label>
                  <span className="text-sm font-semibold">{studioProduct.weight}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/3 border border-white/6">
                  <label className="text-[11px] text-[#71717A] block mb-1">گارانتی</label>
                  <span className="text-sm font-semibold">۲۴ ماه</span>
                </div>
              </div>

              <p className="text-[13px] text-[#A1A1AA] leading-[2] mb-6 flex-1">{studioProduct.description}</p>

              <div className="p-5 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/15 mb-4">
                <div className="text-[28px] font-black text-[#D4AF37]">
                  {formatPrice(studioProduct.price)} <small className="text-sm font-normal text-[#A1A1AA]">تومان</small>
                </div>
              </div>

              <button
                onClick={() => { addToCart(studioProduct); closeStudio(); }}
                className="w-full py-4 rounded-[14px] bg-gradient-to-br from-[#D4AF37] to-[#B8960C] text-[#09090B] text-base font-bold border-none cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2"
                style={{ fontFamily: "'Vazirmatn', sans-serif" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        )}
      </div>

      {/* TOAST */}
      <div className={`toast ${toast ? 'show' : ''}`}>
        <span className="text-[#D4AF37]">✓</span>
        <span>{toast}</span>
      </div>
    </div>
  );
}
