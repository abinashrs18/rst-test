import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import { COMPANY, PRODUCTS } from '../data/siteData';
import { PageRoute, ProductItem } from '../types';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (
    route: PageRoute,
    opts?: { brand?: string; category?: string; search?: string }
  ) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenEnquiry: (preselect?: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Products', route: 'products' },
  { label: 'Brands', route: 'brands' },
  { label: 'Drivers', route: 'drivers' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export function Navbar({
  activeRoute,
  onNavigate,
  onSelectProduct,
  onOpenEnquiry,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const totalMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return 0;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    ).length;
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    setSearchFocused(false);
    onNavigate(route);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchFocused(false);
    setMobileOpen(false);
    onNavigate('products', trimmed ? { search: trimmed } : undefined);
  };

  const handleSelectSuggestion = (product: ProductItem) => {
    setSearchFocused(false);
    setMobileOpen(false);
    setSearchQuery('');
    onSelectProduct(product);
  };

  const showDropdown = searchFocused && searchQuery.trim().length > 0;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] rounded"
          aria-label={COMPANY.name}
        >
          <SafeImage
            src={COMPANY.logoUrl}
            alt={COMPANY.name}
            loading="eager"
            className="h-8 md:h-9 w-auto object-contain"
            fallbackLabel="Retail Solutions & Technologies"
          />
        </button>

        {/* Global Product Search Bar (Desktop & Tablet) */}
        <div ref={searchContainerRef} className="hidden md:block relative flex-1 max-w-xs lg:max-w-sm">
          <form onSubmit={handleSearchSubmit} role="search" aria-label="Search products">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search products, models, brands..."
              aria-label="Search barcode printers, scanners, POS models, or brands"
              className="w-full pl-9 pr-8 py-2 text-sm bg-[#F4F6F9] border border-slate-200 rounded-md text-[#0B1220] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {showDropdown && (
            <div
              role="listbox"
              aria-label="Product search results"
              className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50"
            >
              {suggestions.length === 0 ? (
                <div className="px-4 py-5 text-center space-y-2">
                  <p className="text-sm text-slate-600">
                    No direct matches for &ldquo;{searchQuery.trim()}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="text-xs font-semibold text-[#0F4C81] hover:underline"
                  >
                    Search full catalog
                  </button>
                </div>
              ) : (
                <>
                  <div className="divide-y divide-slate-100 max-h-[340px] overflow-y-auto">
                    {suggestions.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        role="option"
                        onClick={() => handleSelectSuggestion(product)}
                        className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-[#F6F8FA] transition-colors"
                      >
                        <div className="w-11 h-11 rounded-md border border-slate-200 bg-white p-1 flex items-center justify-center shrink-0">
                          <SafeImage
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-contain"
                            fallbackLabel={product.brandName}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#0B1220] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {product.brandName} · {product.categoryName}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="w-full px-4 py-2.5 bg-[#F8FAFC] border-t border-slate-200 text-xs font-semibold text-[#0F4C81] hover:bg-[#EFF5FB] flex items-center justify-center gap-1.5 transition-colors tabular-nums"
                  >
                    View all {totalMatches} {totalMatches === 1 ? 'result' : 'results'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-600 shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeRoute === item.route ||
              (item.route === 'products' && activeRoute === 'product-detail');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] rounded-sm ${
                  isActive ? 'text-[#0B1220] font-semibold' : 'hover:text-[#0B1220]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F4C81] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F4C81]"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Compact Search Strip */}
      <div className="md:hidden border-t border-slate-100 bg-white px-5 py-2.5">
        <form onSubmit={handleSearchSubmit} role="search" aria-label="Search products" className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, models, brands..."
            aria-label="Search products"
            className="w-full pl-9 pr-9 py-2 text-sm bg-[#F4F6F9] border border-slate-200 rounded-md text-[#0B1220] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-5 py-4">
          <nav className="flex flex-col divide-y divide-slate-100" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`py-3 text-left text-base font-medium min-h-[44px] ${
                activeRoute === 'home' ? 'text-[#0F4C81] font-semibold' : 'text-slate-700'
              }`}
            >
              Home
            </button>
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeRoute === item.route ||
                (item.route === 'products' && activeRoute === 'product-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`py-3 text-left text-base font-medium min-h-[44px] ${
                    isActive ? 'text-[#0F4C81] font-semibold' : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('ewaste')}
              className={`py-3 text-left text-base font-medium min-h-[44px] ${
                activeRoute === 'ewaste' ? 'text-[#0F4C81] font-semibold' : 'text-slate-700'
              }`}
            >
              E-Waste Policy
            </button>
          </nav>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors min-h-[44px]"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
