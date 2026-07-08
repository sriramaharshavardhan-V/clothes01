'use client';

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import { useShowroom, SelectionItem } from '@/components/ShowroomContext';
import { useToast } from '@/components/Toast';
import { 
  Search, Mic, MicOff, SlidersHorizontal, Compass, X, 
  MapPin, Plus, Minus, Send, RotateCw, Sparkles, Loader2, Heart,
  Tag, Layers, Shirt, UserCheck, Calendar, Palette, Percent,
  ChevronLeft, ChevronRight, Maximize2, ZoomIn, ShoppingBag
} from 'lucide-react';
import ImageWithFallback from '@/components/ImageWithFallback';
import PremiumProductCard from '@/components/PremiumProductCard';
import AnimatedBackground from '@/components/AnimatedBackground';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomerDashboard() {
  const { kioskMode, selectionList, addToSelectionList, removeFromSelectionList, clearSelectionList, user } = useShowroom();
  const { toast } = useToast();

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  // 14 Showroom Filters
  const [filterGender, setFilterGender] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterFabric, setFilterFabric] = useState('All');
  const [filterSize, setFilterSize] = useState('All');
  const [filterColor, setFilterColor] = useState('All');
  const [filterBrand, setFilterBrand] = useState('All');
  const [filterSleeve, setFilterSleeve] = useState('All');
  const [filterFit, setFilterFit] = useState('All');
  const [filterPattern, setFilterPattern] = useState('All');
  const [filterOccasion, setFilterOccasion] = useState('All');
  const [filterSeason, setFilterSeason] = useState('All');
  const [filterStockStatus, setFilterStockStatus] = useState('All');
  const [filterDiscount, setFilterDiscount] = useState('All');
  const [filterPriceRange, setFilterPriceRange] = useState('All');

  // UI Drawer/Modal states
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [selectionDrawerOpen, setSelectionDrawerOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Confetti / Paging success states
  const [showConfetti, setShowConfetti] = useState(false);
  const [isPaging, setIsPaging] = useState(false);
  const [pagingSuccess, setPagingSuccess] = useState(false);

  // Detail Modal specific configs
  const [detailColor, setDetailColor] = useState('');
  const [detailSize, setDetailSize] = useState('');
  const [detailQty, setDetailQty] = useState(1);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  // 360° Viewer States
  const [viewerMode, setViewerMode] = useState(false);
  const [viewerAngle, setViewerAngle] = useState(0); // 0 to 3 index
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const isDragging = useRef(false);

  // Voice Search Recognition setup
  const recognitionRef = useRef<any>(null);

  // Swipe gesture refs
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    fetchProducts();
    const savedFavs = localStorage.getItem('aura_favorites');
    if (savedFavs) {
      try { setFavorites(JSON.parse(savedFavs)); } catch {}
    }
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (res.ok) {
        setProducts(data);
      } else {
        toast('error', 'Error', 'Failed to retrieve products from database');
      }
    } catch (e) {
      toast('error', 'Network Error', 'Check your connection to showroom servers');
    } finally {
      setLoading(false);
    }
  };

  // Web Speech API Voice Search
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = 'en-US';

        rec.onstart = () => setIsListening(true);
        rec.onend = () => setIsListening(false);
        rec.onresult = (event: any) => {
          const resultText = event.results[0][0].transcript;
          setSearchQuery(resultText);
          toast('info', 'Voice Search', `Searching for "${resultText}"`);
        };
        rec.onerror = () => {
          setIsListening(false);
          toast('warning', 'Voice Search Error', 'Could not capture audio clearly');
        };
        recognitionRef.current = rec;
      }
    }
  }, []);

  const toggleVoiceSearch = () => {
    if (!recognitionRef.current) {
      toast('info', 'Not Supported', 'Voice search is not supported on this browser version');
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleFavoriteToggle = (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    let nextFavs = [...favorites];
    if (favorites.includes(productId)) {
      nextFavs = nextFavs.filter(id => id !== productId);
      toast('info', 'Favorites Updated', 'Item removed from favorites');
    } else {
      nextFavs.push(productId);
      toast('success', 'Added to Favorites', 'Garment saved to favorites list');
    }
    setFavorites(nextFavs);
    localStorage.setItem('aura_favorites', JSON.stringify(nextFavs));
  };

  // Strict Multi-Term Filtering Logic
  const filteredProducts = products.filter(p => {
    // 1. Strict Search Queries (Checking each keyword/term separately)
    if (searchQuery) {
      const terms = searchQuery.toLowerCase().split(/\s+/).filter(t => t.length > 0);
      
      const matchesAllTerms = terms.every(term => {
        const matchName = p.name?.toLowerCase().includes(term);
        const matchBrand = p.brand?.toLowerCase().includes(term);
        const matchType = p.type?.toLowerCase().includes(term);
        const matchFabric = p.fabric?.toLowerCase().includes(term);
        const matchCategory = p.category?.toLowerCase().includes(term);
        const matchOccasion = p.occasion?.toLowerCase().includes(term);
        const matchSeason = p.season?.toLowerCase().includes(term);
        const matchColor = p.colors?.some((c: string) => c.toLowerCase().includes(term));
        const matchSize = p.sizes?.some((s: string) => s.toLowerCase() === term);

        return matchName || matchBrand || matchType || matchFabric || matchCategory || matchOccasion || matchSeason || matchColor || matchSize;
      });

      if (!matchesAllTerms) return false;
    }

    // 2. Gender / Collection
    if (filterGender !== 'All' && p.category !== filterGender) return false;

    // 3. Clothing Categories
    if (filterCategory !== 'All' && p.type !== filterCategory) return false;

    // 4. Fabric Types
    if (filterFabric !== 'All' && p.fabric !== filterFabric) return false;

    // 5. Size Availability
    if (filterSize !== 'All' && !p.sizes?.includes(filterSize)) return false;

    // 6. Color Selection
    if (filterColor !== 'All' && !p.colors?.includes(filterColor)) return false;

    // 7. Brands
    if (filterBrand !== 'All' && p.brand !== filterBrand) return false;

    // 8. Sleeve Types
    if (filterSleeve !== 'All' && p.sleeveType !== filterSleeve) return false;

    // 9. Fit Types
    if (filterFit !== 'All' && p.fitType !== filterFit) return false;

    // 10. Pattern Types
    if (filterPattern !== 'All' && p.patternType !== filterPattern) return false;

    // 11. Occasions
    if (filterOccasion !== 'All' && p.occasion !== filterOccasion) return false;

    // 12. Seasons
    if (filterSeason !== 'All' && p.season !== filterSeason) return false;

    // 13. Stock Status
    if (filterStockStatus !== 'All') {
      if (filterStockStatus === 'In Stock' && p.stock === 0) return false;
      if (filterStockStatus === 'Low Stock' && (p.stock === 0 || p.stock > 5)) return false;
      if (filterStockStatus === 'Out of Stock' && p.stock > 0) return false;
      if (filterStockStatus === 'New Arrival' && !p.isNewArrival) return false;
      if (filterStockStatus === 'Best Seller' && !p.isBestSeller) return false;
      if (filterStockStatus === 'Trending' && !p.isTrending) return false;
    }

    // 14. Discount Filter
    if (filterDiscount !== 'All') {
      if (filterDiscount === 'No Discount' && p.discount > 0) return false;
      if (filterDiscount === '10% Off' && p.discount !== 10) return false;
      if (filterDiscount === '20% Off' && p.discount !== 20) return false;
      if (filterDiscount === '30% Off' && p.discount !== 30) return false;
      if (filterDiscount === '40% Off' && p.discount !== 40) return false;
      if (filterDiscount === 'Festival Offer' && p.discountType !== 'Festival Offer') return false;
      if (filterDiscount === 'Clearance Sale' && p.discountType !== 'Clearance Sale') return false;
      if (filterDiscount === 'Buy 1 Get 1' && p.discountType !== 'Buy 1 Get 1') return false;
    }

    // 15. Price Ranges (INR ₹)
    if (filterPriceRange !== 'All') {
      const finalPrice = p.price * (1 - (p.discount || 0) / 100);
      if (filterPriceRange === 'Under ₹500' && finalPrice > 500) return false;
      if (filterPriceRange === '₹500–₹999' && (finalPrice < 500 || finalPrice > 999)) return false;
      if (filterPriceRange === '₹1000–₹1499' && (finalPrice < 1000 || finalPrice > 1499)) return false;
      if (filterPriceRange === '₹1500–₹1999' && (finalPrice < 1500 || finalPrice > 1999)) return false;
      if (filterPriceRange === '₹2000–₹2999' && (finalPrice < 2000 || finalPrice > 2999)) return false;
      if (filterPriceRange === '₹3000–₹4999' && (finalPrice < 3000 || finalPrice > 4999)) return false;
      if (filterPriceRange === '₹5000–₹9999' && (finalPrice < 5000 || finalPrice > 9999)) return false;
      if (filterPriceRange === 'Above ₹10000' && finalPrice <= 10000) return false;
    }

    return true;
  });

  const openProductDetails = (product: any) => {
    setSelectedProduct(product);
    setDetailColor(product.colors?.[0] || '');
    setDetailSize(product.sizes?.[0] || '');
    setDetailQty(1);
    setActiveImgIdx(0);
    setViewerMode(false);
    setViewerAngle(0);
  };

  const handleViewerMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.clientX;
    dragStartAngle.current = viewerAngle;
    isDragging.current = true;
  };

  const handleViewerMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !selectedProduct?.view360) return;
    const deltaX = e.clientX - dragStartX.current;
    const steps = Math.floor(deltaX / 40);
    let nextAngle = (dragStartAngle.current - steps) % selectedProduct.view360.length;
    if (nextAngle < 0) nextAngle += selectedProduct.view360.length;
    setViewerAngle(nextAngle);
  };

  const handleViewerMouseUp = () => {
    isDragging.current = false;
  };

  const handleViewerTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
    dragStartAngle.current = viewerAngle;
    isDragging.current = true;
  };

  const handleViewerTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current || !selectedProduct?.view360) return;
    const deltaX = e.touches[0].clientX - dragStartX.current;
    const steps = Math.floor(deltaX / 30);
    let nextAngle = (dragStartAngle.current - steps) % selectedProduct.view360.length;
    if (nextAngle < 0) nextAngle += selectedProduct.view360.length;
    setViewerAngle(nextAngle);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX; // Reset
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (viewerMode) {
      isDragging.current = false;
      return;
    }
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(distance) > minSwipeDistance && selectedProduct?.images) {
      if (distance > 0) {
        // Swiped left
        setActiveImgIdx(prev => (prev === selectedProduct.images.length - 1 ? 0 : prev + 1));
      } else {
        // Swiped right
        setActiveImgIdx(prev => (prev === 0 ? selectedProduct.images.length - 1 : prev - 1));
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    const priceWithDiscount = selectedProduct.price * (1 - (selectedProduct.discount || 0) / 100);
    
    const item: SelectionItem = {
      productId: selectedProduct._id,
      name: selectedProduct.name,
      price: priceWithDiscount,
      image: selectedProduct.images?.[0] || '',
      size: detailSize,
      color: detailColor,
      qty: detailQty,
      rack: selectedProduct.rack,
      section: selectedProduct.section,
      floor: selectedProduct.floor
    };

    addToSelectionList(item);
    toast('success', 'Selection Added', `Added ${detailQty}x ${selectedProduct.name} to box.`);
    setSelectedProduct(null);
  };

  const handleCallSalesperson = async () => {
    if (selectionList.length === 0) {
      toast('warning', 'Empty Selection', 'Please add some garments to your selection list first');
      return;
    }

    setIsPaging(true);
    const customerNum = user?.customerNumber || `CUST-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerNumber: customerNum,
          selectedProducts: selectionList.map(i => ({
            productId: i.productId,
            qty: i.qty,
            size: i.size,
            color: i.color
          })),
          priority: 'High'
        })
      });

      if (res.ok) {
        setShowConfetti(true);
        setPagingSuccess(true);
        clearSelectionList();
        toast('success', 'Stylist Paged', 'Showroom agent paged successfully!');
        setTimeout(() => setShowConfetti(false), 5000);
      } else {
        toast('error', 'Request Failed', 'Failed to contact showroom staff.');
      }
    } catch (e) {
      toast('error', 'Network Failure', 'Unable to reach showroom server');
    } finally {
      setIsPaging(false);
    }
  };

  // Seeding filter values
  const genders = ['All', 'Men', 'Women', 'Kids', 'Boys', 'Girls', 'Unisex', 'Ethnic Wear', 'Sportswear'];
  const categories = ['All', 'Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Shorts', 'Hoodies', 'Jackets', 'Coats', 'Blazers', 'Sweaters', 'Dresses', 'Sarees', 'Kurtas', 'Kurtis', 'Leggings', 'Skirts', 'Nightwear', 'Activewear'];
  const fabrics = ['All', 'Cotton', 'Silk', 'Linen', 'Polyester', 'Rayon', 'Denim', 'Wool', 'Velvet', 'Chiffon', 'Georgette', 'Satin', 'Khadi'];
  const sizesList = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];
  const colorsList = ['All', 'Black', 'White', 'Blue', 'Navy Blue', 'Sky Blue', 'Red', 'Maroon', 'Green', 'Olive Green', 'Yellow', 'Mustard', 'Orange', 'Pink', 'Purple', 'Brown', 'Beige', 'Grey', 'Charcoal', 'Cream', 'Gold'];
  const brands = ['All', 'Premium Fashion', 'Urban Style', 'Classic Wear', 'Royal Threads', 'Fashion Hub', 'Elite Collection', 'Trend Zone', 'Modern Outfit'];
  
  const sleeveTypes = ['All', 'Full Sleeve', 'Half Sleeve', 'Sleeveless', 'Three Quarter', 'Roll Up', 'Cap Sleeve', 'Bell Sleeve', 'Puff Sleeve'];
  const fitTypes = ['All', 'Slim Fit', 'Regular Fit', 'Relaxed Fit', 'Oversized', 'Skinny Fit', 'Straight Fit', 'Loose Fit', 'Tailored Fit'];
  const patternTypes = ['All', 'Plain', 'Printed', 'Checked', 'Striped', 'Floral', 'Abstract', 'Embroidered', 'Textured'];
  const occasions = ['All', 'Casual', 'Formal', 'Party Wear', 'Wedding', 'Festival', 'Office Wear', 'College Wear', 'Daily Wear'];
  const seasons = ['All', 'Summer', 'Winter', 'Monsoon', 'Spring', 'Autumn', 'All Season', 'Festive Collection', 'Limited Edition'];
  const stockStatuses = ['All', 'In Stock', 'Low Stock', 'Out of Stock', 'New Arrival', 'Best Seller', 'Trending'];
  const discounts = ['All', 'No Discount', '10% Off', '20% Off', '30% Off', '40% Off', 'Festival Offer', 'Clearance Sale', 'Buy 1 Get 1'];
  const priceRanges = ['All', 'Under ₹500', '₹500–₹999', '₹1000–₹1499', '₹1500–₹1999', '₹2000–₹2999', '₹3000–₹4999', '₹5000–₹9999', 'Above ₹10000'];

  const viewNames = [
    'Front View',
    'Back View',
    'Side View',
    'Zoom View',
    'Fabric Close-up',
    'Model Wearing',
    'Folded Product',
    'Lifestyle View'
  ];

  return (
    <div className={`min-h-screen flex flex-col text-zinc-800 relative select-none ${kioskMode ? 'text-lg' : 'text-base'}`}>
      <AnimatedBackground page="customer" />
      
      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => {
            const randomX = Math.random() * 100;
            const randomDelay = Math.random() * 2.5;
            const colors = ['#d4af37', '#e5c158', '#ffffff', '#a16207'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            return (
              <motion.div
                key={i}
                initial={{ y: -50, x: `${randomX}vw`, opacity: 1, rotate: 0 }}
                animate={{ y: '100vh', rotate: 360, opacity: 0 }}
                transition={{ duration: 3.5 + Math.random() * 2, delay: randomDelay, ease: 'linear' }}
                className="absolute w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: randomColor }}
              />
            );
          })}
        </div>
      )}

      <Navbar onOpenSelection={() => setSelectionDrawerOpen(true)} />

      {/* Main View Container */}
      <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-24 md:pb-8 gap-8 relative">
        
        {/* Left Sidebar: Detailed 14 filters inside glass panels */}
        <aside className="hidden lg:flex flex-col gap-6 w-72 flex-shrink-0">
          <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-zinc-200/60 sticky top-28 max-h-[82vh] overflow-y-auto pr-2 flex flex-col gap-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="flex justify-between items-center pb-3 border-b border-zinc-150">
              <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Showroom Filters</span>
              </h3>
              <button 
                onClick={() => {
                  setFilterGender('All'); setFilterCategory('All'); setFilterFabric('All');
                  setFilterSize('All'); setFilterColor('All');
                  setFilterBrand('All'); setFilterSleeve('All'); setFilterFit('All');
                  setFilterPattern('All'); setFilterOccasion('All'); setFilterSeason('All');
                  setFilterStockStatus('All'); setFilterDiscount('All'); setFilterPriceRange('All');
                  setSearchQuery('');
                }}
                className="text-[9px] uppercase font-bold text-zinc-500 hover:text-primary transition-colors"
              >
                Reset All
              </button>
            </div>

            {/* 1. Gender */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <UserCheck className="w-3 h-3 text-primary" /> Gender Collection
              </label>
              <select
                value={filterGender} onChange={(e) => setFilterGender(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {genders.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            {/* 2. Clothing Category */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <Shirt className="w-3 h-3 text-primary" /> Clothing Category
              </label>
              <select
                value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* 3. Fabric Types */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <Layers className="w-3 h-3 text-primary" /> Fabric Type
              </label>
              <select
                value={filterFabric} onChange={(e) => setFilterFabric(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {fabrics.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            {/* 4. Sizes */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3 h-3 text-primary" /> Size Selection
              </label>
              <select
                value={filterSize} onChange={(e) => setFilterSize(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {sizesList.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* 5. Colors */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <Palette className="w-3 h-3 text-primary" /> Color Selection
              </label>
              <select
                value={filterColor} onChange={(e) => setFilterColor(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {colorsList.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* 6. Brands */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3 h-3 text-primary" /> Designer Brand
              </label>
              <select
                value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* 7. Price Ranges */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Price Range</label>
              <select
                value={filterPriceRange} onChange={(e) => setFilterPriceRange(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {priceRanges.map(pr => <option key={pr} value={pr}>{pr}</option>)}
              </select>
            </div>

            {/* 8. Sleeve Types */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Sleeve Cut</label>
              <select
                value={filterSleeve} onChange={(e) => setFilterSleeve(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {sleeveTypes.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* 9. Fit Types */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Garment Fit</label>
              <select
                value={filterFit} onChange={(e) => setFilterFit(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {fitTypes.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            {/* 10. Pattern Types */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Pattern Style</label>
              <select
                value={filterPattern} onChange={(e) => setFilterPattern(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {patternTypes.map(pt => <option key={pt} value={pt}>{pt}</option>)}
              </select>
            </div>

            {/* 11. Occasions */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Occasion Suitability</label>
              <select
                value={filterOccasion} onChange={(e) => setFilterOccasion(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {occasions.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            {/* 12. Seasons */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3 h-3 text-primary" /> Season / Theme
              </label>
              <select
                value={filterSeason} onChange={(e) => setFilterSeason(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {seasons.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* 13. Stock Status */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Availability Status</label>
              <select
                value={filterStockStatus} onChange={(e) => setFilterStockStatus(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {stockStatuses.map(ss => <option key={ss} value={ss}>{ss}</option>)}
              </select>
            </div>

            {/* 14. Discounts */}
            <div>
              <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <Percent className="w-3 h-3 text-primary" /> Special Offers
              </label>
              <select
                value={filterDiscount} onChange={(e) => setFilterDiscount(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs font-bold text-zinc-700 focus:outline-none shadow-sm"
              >
                {discounts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

          </div>
        </aside>

        {/* Right Side: Search and Product Catalog Grid */}
        <main className="flex-grow flex flex-col gap-6">
          
          {/* Search Header Bar */}
          <div className="flex gap-3">
            <div className="relative flex-grow bg-white/70 backdrop-blur-md rounded-2xl border border-zinc-200/60 overflow-hidden shadow-sm">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-zinc-400" />
              <input
                type="text"
                placeholder="Search premium apparel, fabrics, fits, sleeves or occasions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent py-3.5 pl-12 pr-12 text-sm text-zinc-800 placeholder-zinc-455 focus:outline-none"
              />
              
              <button
                onClick={toggleVoiceSearch}
                className={`absolute right-3.5 top-2.5 p-1.5 rounded-lg border ${
                  isListening
                    ? 'bg-rose-50 border-rose-350 text-rose-550 animate-pulse'
                    : 'bg-zinc-100/80 border-zinc-200 text-zinc-400 hover:text-zinc-600'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>

            <button
              onClick={() => setFilterDrawerOpen(true)}
              className="lg:hidden p-3.5 rounded-2xl border border-zinc-200 bg-white/70 text-zinc-550 hover:text-zinc-700 shadow-sm backdrop-blur-md"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Voice Search Feedback */}
          <AnimatePresence>
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider">Showroom Voice Assistant Active...</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-primary rounded-full animate-bounce"
                      style={{ height: '12px', animationDelay: `${i * 0.15}s`, animationDuration: '0.6s' }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between items-center text-xs text-zinc-500 font-bold uppercase tracking-wider px-1">
            <span>Showroom Catalog ({filteredProducts.length} results)</span>
          </div>

          {/* Catalog Listing */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-96 rounded-2xl border border-white/5 bg-zinc-900/30 skeleton-loader" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-24 rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/10 glass">
              <Compass className="w-12 h-12 text-zinc-650 mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">No Matching Apparel</h3>
              <p className="text-sm text-zinc-500 max-w-sm mx-auto">
                No items match your active filters in this showroom. Clear filters to browse the full catalog.
              </p>
              <button
                onClick={() => {
                  setFilterGender('All'); setFilterCategory('All'); setFilterFabric('All');
                  setFilterSize('All'); setFilterColor('All');
                  setFilterBrand('All'); setFilterSleeve('All'); setFilterFit('All');
                  setFilterPattern('All'); setFilterOccasion('All'); setFilterSeason('All');
                  setFilterStockStatus('All'); setFilterDiscount('All'); setFilterPriceRange('All');
                  setSearchQuery('');
                }}
                className="mt-6 px-4 py-2 border border-zinc-700 hover:border-zinc-500 rounded-lg text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-zinc-200"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((p, idx) => (
                <PremiumProductCard
                  key={p._id}
                  product={p}
                  isFav={favorites.includes(p._id)}
                  onFavoriteToggle={handleFavoriteToggle}
                  onClick={() => openProductDetails(p)}
                  index={idx}
                  theme="light"
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Slide Drawer: Mobile Filter Drawer */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/80 backdrop-blur-sm lg:hidden">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="w-full max-w-sm h-full bg-zinc-900 border-l border-zinc-850 p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Garment Filters</span>
                  </h3>
                  <button onClick={() => setFilterDrawerOpen(false)} className="p-1 text-zinc-500 hover:text-zinc-300">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-4 overflow-y-auto max-h-[72vh] pr-1">
                  {/* Gender */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Gender</label>
                    <select
                      value={filterGender} onChange={(e) => setFilterGender(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {genders.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>

                  {/* Clothing category */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Clothing category</label>
                    <select
                      value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  {/* Fabric */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Fabric</label>
                    <select
                      value={filterFabric} onChange={(e) => setFilterFabric(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {fabrics.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>

                  {/* Size */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Size</label>
                    <select
                      value={filterSize} onChange={(e) => setFilterSize(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {sizesList.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  {/* Color */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Color</label>
                    <select
                      value={filterColor} onChange={(e) => setFilterColor(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {colorsList.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  {/* Brand */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Brand</label>
                    <select
                      value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {brands.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Price range</label>
                    <select
                      value={filterPriceRange} onChange={(e) => setFilterPriceRange(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {priceRanges.map(pr => <option key={pr} value={pr}>{pr}</option>)}
                    </select>
                  </div>

                  {/* Stock Status */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Stock status</label>
                    <select
                      value={filterStockStatus} onChange={(e) => setFilterStockStatus(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {stockStatuses.map(ss => <option key={ss} value={ss}>{ss}</option>)}
                    </select>
                  </div>

                  {/* Discounts */}
                  <div>
                    <label className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Discounts</label>
                    <select
                      value={filterDiscount} onChange={(e) => setFilterDiscount(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl py-2 px-3 text-xs font-bold text-zinc-300 focus:outline-none"
                    >
                      {discounts.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setFilterDrawerOpen(false)}
                className="w-full mt-4 py-3.5 rounded-xl bg-primary text-zinc-950 font-black text-xs uppercase tracking-widest"
              >
                Apply Filters
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal: Detailed Viewer with 7 Specific Views & 360 viewer */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-zinc-950/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl glass rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto my-6"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-2 gap-8 mt-4">
                
                {/* Left Side: Rotator or Multi-view Gallery */}
                <div className="flex flex-col gap-4">
                  <div 
                    className="aspect-[4/5] bg-zinc-900/50 border border-zinc-800 rounded-2xl relative overflow-hidden flex items-center justify-center group"
                    onMouseDown={viewerMode ? handleViewerMouseDown : undefined}
                    onMouseMove={viewerMode ? handleViewerMouseMove : (isZoomed ? handleMouseMove : undefined)}
                    onMouseUp={viewerMode ? handleViewerMouseUp : undefined}
                    onMouseLeave={viewerMode ? handleViewerMouseUp : () => setIsZoomed(false)}
                    onTouchStart={viewerMode ? handleViewerTouchStart : handleTouchStart}
                    onTouchMove={viewerMode ? handleViewerTouchMove : handleTouchMove}
                    onTouchEnd={viewerMode ? handleViewerMouseUp : handleTouchEnd}
                    onMouseEnter={!viewerMode ? () => setIsZoomed(true) : undefined}
                  >
                    {viewerMode && selectedProduct.view360 && selectedProduct.view360.length > 0 ? (
                      <img
                        src={selectedProduct.view360[viewerAngle]}
                        alt="360 rotation"
                        className="w-full h-full object-cover select-none pointer-events-none"
                      />
                    ) : (
                      <div className="w-full h-full relative overflow-hidden">
                        <ImageWithFallback
                          src={selectedProduct.images?.[activeImgIdx]}
                          alt={selectedProduct.name}
                          fallbackText={selectedProduct.name}
                          category={selectedProduct.type}
                          gender={selectedProduct.category}
                          className="w-full h-full object-cover transition-transform duration-200 pointer-events-none"
                          style={isZoomed ? {
                            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                            transform: 'scale(1.8)',
                          } : undefined}
                        />
                      </div>
                    )}

                    {/* Navigation Arrows */}
                    {!viewerMode && selectedProduct.images && selectedProduct.images.length > 1 && (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImgIdx(prev => (prev === 0 ? selectedProduct.images.length - 1 : prev - 1));
                          }}
                          className="absolute left-3 p-2 rounded-full bg-zinc-950/75 border border-white/5 text-zinc-400 hover:text-primary hover:border-primary/25 hover:scale-105 active:scale-95 transition-all shadow-lg pointer-events-auto"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImgIdx(prev => (prev === selectedProduct.images.length - 1 ? 0 : prev + 1));
                          }}
                          className="absolute right-3 p-2 rounded-full bg-zinc-950/75 border border-white/5 text-zinc-400 hover:text-primary hover:border-primary/25 hover:scale-105 active:scale-95 transition-all shadow-lg pointer-events-auto"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}

                    {/* Expand/Lightbox Trigger */}
                    {!viewerMode && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxOpen(true);
                        }}
                        className="absolute top-3 right-3 p-2 rounded-xl bg-zinc-950/75 border border-white/5 text-zinc-400 hover:text-primary hover:border-primary/25 hover:scale-105 transition-all shadow-lg pointer-events-auto"
                        title="Open Lightbox"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
                      {viewerMode ? (
                        <span className="px-2.5 py-1.5 rounded-lg bg-primary/95 text-[9px] font-black text-zinc-950 uppercase tracking-widest flex items-center gap-1.5 shadow-lg">
                          <RotateCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Drag horizontally to rotate</span>
                        </span>
                      ) : (
                        <button
                          onClick={(e) => { e.stopPropagation(); setViewerMode(true); }}
                          className="pointer-events-auto px-2.5 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[9px] font-bold text-zinc-300 hover:text-primary hover:border-primary/20 uppercase tracking-widest flex items-center gap-1.5 shadow-md"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>View 360°</span>
                        </button>
                      )}

                      {viewerMode && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setViewerMode(false); }}
                          className="pointer-events-auto px-2 py-1 rounded bg-zinc-950/80 border border-zinc-800 text-[8px] font-bold text-zinc-400 hover:text-zinc-200 uppercase tracking-widest shadow-md"
                        >
                          Show Views
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Active view name text */}
                  {!viewerMode && (
                    <div className="text-center text-[10px] uppercase font-bold text-primary tracking-widest">
                      Currently Showing: {viewNames[activeImgIdx] || 'View'}
                    </div>
                  )}

                  {/* Detailed 8 view tags strip */}
                  {!viewerMode && selectedProduct.images && (
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                      {selectedProduct.images.map((imgUrl: string, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImgIdx(idx)}
                          className={`w-16 h-20 rounded-lg overflow-hidden border shrink-0 flex flex-col justify-between relative ${
                            activeImgIdx === idx ? 'border-primary' : 'border-zinc-800'
                          }`}
                        >
                          <ImageWithFallback
                            src={imgUrl}
                            alt={viewNames[idx] || 'View'}
                            fallbackText={selectedProduct.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-zinc-950/80 text-[7px] font-black uppercase text-zinc-300 py-0.5 text-center truncate">
                            {viewNames[idx] ? viewNames[idx].split(' ')[0] : 'View'}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Side: Product Details */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="mb-4">
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <span className="text-xs font-black text-primary uppercase tracking-widest">{selectedProduct.brand}</span>
                        {selectedProduct.discount > 0 && (
                          <span className="text-[10px] font-black uppercase text-rose-400 border border-rose-500/25 px-2 py-0.5 rounded bg-rose-950/20">
                            {selectedProduct.discountType || `${selectedProduct.discount}% Off`}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black tracking-wide text-zinc-100 mb-1">{selectedProduct.name}</h3>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
                        {selectedProduct.category} | {selectedProduct.type} | {selectedProduct.fabric}
                      </p>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-medium mb-5">
                      {selectedProduct.description}
                    </p>

                    {/* Clothing Spec Capsules */}
                    <div className="grid grid-cols-2 gap-2 mb-5 text-[10px] font-semibold text-zinc-400 uppercase tracking-wide">
                      <div className="bg-zinc-950/40 border border-zinc-900 px-3 py-2 rounded-xl">
                        <span className="text-zinc-650 block text-[8px] font-black">Occasion</span>
                        <span className="text-zinc-200 mt-0.5 block">{selectedProduct.occasion}</span>
                      </div>
                      <div className="bg-zinc-950/40 border border-zinc-900 px-3 py-2 rounded-xl">
                        <span className="text-zinc-650 block text-[8px] font-black">Season</span>
                        <span className="text-zinc-200 mt-0.5 block">{selectedProduct.season}</span>
                      </div>
                      <div className="bg-zinc-950/40 border border-zinc-900 px-3 py-2 rounded-xl">
                        <span className="text-zinc-650 block text-[8px] font-black">Sleeve Type</span>
                        <span className="text-zinc-200 mt-0.5 block">{selectedProduct.sleeveType}</span>
                      </div>
                      <div className="bg-zinc-950/40 border border-zinc-900 px-3 py-2 rounded-xl">
                        <span className="text-zinc-650 block text-[8px] font-black">Fit Cut</span>
                        <span className="text-zinc-200 mt-0.5 block">{selectedProduct.fitType}</span>
                      </div>
                    </div>

                    {/* Coordinates */}
                    <div className="p-4 rounded-xl border border-white/5 bg-zinc-900/40 glass mb-5 grid grid-cols-3 text-center">
                      <div>
                        <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-0.5">Floor</p>
                        <p className="text-sm font-black text-zinc-100">{selectedProduct.floor || 1}</p>
                      </div>
                      <div className="border-x border-white/5">
                        <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-0.5">Section Zone</p>
                        <p className="text-xs font-bold text-zinc-100 truncate px-1">{selectedProduct.section}</p>
                      </div>
                      <div>
                        <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-0.5">Rack</p>
                        <p className="text-sm font-black text-primary">{selectedProduct.rack}</p>
                      </div>
                    </div>

                    {/* Colors & Sizes Selector */}
                    <div className="flex flex-col gap-4 mb-5">
                      {selectedProduct.colors && (
                        <div>
                          <label className="block text-[9px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Colors</label>
                          <div className="flex gap-2">
                            {selectedProduct.colors.map((c: string) => (
                              <button
                                key={c} onClick={() => setDetailColor(c)}
                                className={`px-2.5 py-1 rounded-lg border text-xs font-bold transition-all ${
                                  detailColor === c ? 'border-primary text-primary bg-primary/5' : 'border-zinc-800 text-zinc-400'
                                }`}
                              >
                                {c}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedProduct.sizes && (
                        <div>
                          <label className="block text-[9px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Sizes</label>
                          <div className="flex gap-2">
                            {selectedProduct.sizes.map((s: string) => (
                              <button
                                key={s} onClick={() => setDetailSize(s)}
                                className={`w-8 h-8 rounded-lg border text-xs font-bold transition-all ${
                                  detailSize === s ? 'border-primary text-primary bg-primary/5' : 'border-zinc-800 text-zinc-400'
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-zinc-500 font-bold uppercase tracking-wide text-[9px]">Stock Status:</span>
                        {selectedProduct.stock > 0 ? (
                          <span className={`font-bold flex items-center gap-1.5 ${selectedProduct.stock <= 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${selectedProduct.stock <= 5 ? 'bg-rose-400 animate-ping' : 'bg-emerald-400'}`} />
                            {selectedProduct.stock <= 5 ? `Low Stock (${selectedProduct.stock} left)` : `In Stock (${selectedProduct.stock} units)`}
                          </span>
                        ) : (
                          <span className="text-zinc-500 font-bold uppercase">Out of Stock</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Footer CTAs */}
                  <div className="flex gap-3 pt-4 border-t border-white/5 items-center">
                    <div className="flex border border-zinc-800 rounded-xl bg-zinc-950/60 items-center">
                      <button
                        onClick={() => setDetailQty(q => Math.max(1, q - 1))}
                        className="p-3 text-zinc-500 hover:text-zinc-300"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-black">{detailQty}</span>
                      <button
                        onClick={() => setDetailQty(q => q + 1)}
                        className="p-3 text-zinc-500 hover:text-zinc-300"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={handleAddToCart}
                      className="flex-grow py-3.5 rounded-xl gold-gradient-bg text-zinc-950 font-black text-xs uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4.5 h-4.5" />
                      <span>Add to Selection Box</span>
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Drawer: Selection cart */}
      <AnimatePresence>
        {selectionDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="w-full max-w-md h-full bg-zinc-900 border-l border-zinc-800 p-6 flex flex-col justify-between shadow-2xl relative"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-xs font-bold text-primary uppercase">
                      My Selection Box
                    </span>
                  </div>
                  <button onClick={() => setSelectionDrawerOpen(false)} className="p-1 text-zinc-500 hover:text-zinc-300">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {pagingSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-950/40 text-emerald-400 text-xs mb-6 text-center leading-relaxed font-semibold"
                  >
                    <Sparkles className="w-5 h-5 text-primary mx-auto mb-2 animate-bounce" />
                    <p className="text-zinc-100 font-bold mb-1">Stylist Called Successfully!</p>
                    A showroom agent is currently picking up your selected sizes from the racks. They will arrive at your fitting area shortly!
                  </motion.div>
                )}

                {selectionList.length === 0 ? (
                  <div className="text-center py-20 text-zinc-500">
                    <Compass className="w-10 h-10 mx-auto mb-3 text-zinc-700" />
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1">List is Empty</p>
                    <p className="text-[10px] text-zinc-600 max-w-[200px] mx-auto leading-relaxed">
                      Browse catalog items and add them to this list to request stylist service.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 overflow-y-auto max-h-[60vh] pr-1">
                    {selectionList.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex gap-3 p-3 rounded-xl border border-white/5 bg-zinc-950/50 items-center justify-between glass-light"
                      >
                        <div className="flex gap-3 items-center">
                          <div className="w-12 h-14 shrink-0 rounded-lg overflow-hidden bg-zinc-900">
                            <ImageWithFallback
                              src={item.image}
                              alt={item.name}
                              fallbackText={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-bold text-xs text-zinc-200 line-clamp-1">{item.name}</h4>
                            <p className="text-[10px] text-zinc-500 uppercase mt-0.5 font-bold">
                              Size: {item.size} | Color: {item.color} | Qty: {item.qty}
                            </p>
                            <p className="text-[9px] text-primary mt-1 flex items-center gap-1 font-semibold">
                              <MapPin className="w-2.5 h-2.5" />
                              <span>Floor {item.floor}, {item.rack}</span>
                            </p>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => removeFromSelectionList(item.productId, item.size, item.color)}
                          className="text-[10px] uppercase font-bold text-rose-500 hover:text-rose-400 p-1 bg-rose-950/10 hover:bg-rose-950/30 rounded"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {selectionList.length > 0 && (
                <div className="pt-6 border-t border-white/5 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs font-bold px-1 uppercase tracking-wide">
                    <span className="text-zinc-500">Selected Items ({selectionList.reduce((s, i) => s + i.qty, 0)})</span>
                    <button onClick={clearSelectionList} className="text-rose-400 hover:underline">Clear All</button>
                  </div>
                  
                  <button
                    onClick={handleCallSalesperson}
                    disabled={isPaging}
                    className="w-full mt-2 py-4 rounded-xl gold-gradient-bg text-zinc-950 font-black text-xs uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    {isPaging ? (
                      <>
                        <Loader2 className="w-4.5 h-4.5 animate-spin" />
                        <span>Notifying Agent...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Call Salesperson</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox Full Screen Modal */}
      <AnimatePresence>
        {lightboxOpen && selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-zinc-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          >
            {/* Header */}
            <div className="flex justify-between items-center w-full max-w-6xl mx-auto py-2 border-b border-white/5">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">{selectedProduct.brand}</p>
                <h3 className="text-sm font-bold text-zinc-300">{selectedProduct.name} - {viewNames[activeImgIdx] || 'View'}</h3>
              </div>
              <button
                onClick={() => setLightboxOpen(false)}
                className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 active:scale-95 transition-all shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Stage */}
            <div className="flex-1 flex items-center justify-center max-w-3xl mx-auto w-full relative group">
              <button
                onClick={() => setActiveImgIdx(prev => (prev === 0 ? selectedProduct.images.length - 1 : prev - 1))}
                className="absolute left-0 p-3 rounded-full bg-zinc-900/80 border border-white/5 text-zinc-400 hover:text-primary hover:border-primary/25 hover:scale-105 active:scale-95 transition-all shadow-lg z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div 
                className="max-h-[70vh] aspect-[4/5] relative rounded-2xl border border-white/5 overflow-hidden bg-zinc-900/30 flex items-center justify-center cursor-zoom-in"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseEnter={() => setIsZoomed(true)}
              >
                <ImageWithFallback
                  src={selectedProduct.images?.[activeImgIdx]}
                  alt={selectedProduct.name}
                  fallbackText={selectedProduct.name}
                  category={selectedProduct.type}
                  gender={selectedProduct.category}
                  className="max-h-[70vh] w-auto object-contain transition-transform duration-200"
                  style={isZoomed ? {
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    transform: 'scale(1.8)',
                  } : undefined}
                />
              </div>

              <button
                onClick={() => setActiveImgIdx(prev => (prev === selectedProduct.images.length - 1 ? 0 : prev + 1))}
                className="absolute right-0 p-3 rounded-full bg-zinc-900/80 border border-white/5 text-zinc-400 hover:text-primary hover:border-primary/25 hover:scale-105 active:scale-95 transition-all shadow-lg z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Footer / Thumbnail strip */}
            <div className="w-full max-w-6xl mx-auto pt-4 border-t border-white/5">
              <div className="flex gap-2 overflow-x-auto justify-center pb-2 scrollbar-none">
                {selectedProduct.images.map((imgUrl: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`w-14 h-16 rounded-lg overflow-hidden border shrink-0 flex flex-col justify-between relative ${
                      activeImgIdx === idx ? 'border-primary' : 'border-zinc-800'
                    }`}
                  >
                    <ImageWithFallback
                      src={imgUrl}
                      alt={viewNames[idx] || 'View'}
                      fallbackText={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-zinc-950/80 text-[7px] font-black uppercase text-zinc-300 py-0.5 text-center truncate">
                      {viewNames[idx] ? viewNames[idx].split(' ')[0] : 'View'}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-zinc-950/90 backdrop-blur-lg border-t border-white/5 p-3 flex gap-3 md:hidden shadow-[0_-10px_35px_rgba(0,0,0,0.6)]">
        <button
          onClick={() => setFilterDrawerOpen(true)}
          className="flex-1 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-350 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span>Filters</span>
        </button>

        <button
          onClick={() => setSelectionDrawerOpen(true)}
          className="flex-1 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-350 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all relative"
        >
          <ShoppingBag className="w-4 h-4 text-primary" />
          <span>Selection</span>
          {selectionList.length > 0 && (
            <span className="absolute -top-1.5 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-black text-zinc-950">
              {selectionList.reduce((sum, item) => sum + item.qty, 0)}
            </span>
          )}
        </button>

        {selectionList.length > 0 && (
          <button
            onClick={handleCallSalesperson}
            disabled={isPaging}
            className="flex-1.5 py-3 rounded-xl gold-gradient-bg text-zinc-950 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg"
          >
            {isPaging ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>Page Agent</span>
          </button>
        )}
      </div>

    </div>
  );
}
