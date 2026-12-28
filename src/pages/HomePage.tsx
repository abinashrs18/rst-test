import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Leaf,
  Truck,
  Cpu,
} from 'lucide-react';
import {
  BRANDS,
  CATEGORIES,
  HERO_SLIDES,
  IMPACT_STATS,
  PRODUCTS,
} from '../data/siteData';
import { CategoryGroup, PageRoute, ProductItem } from '../types';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  onNavigate: (route: PageRoute, opts?: { brand?: string; category?: string }) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenEnquiry: (preselect?: string) => void;
}

const GROUPS: CategoryGroup[] = ['All', 'Printers', 'Scanners', 'POS & Mobility', 'Software'];

const HOME_FAQS = [
  {
    q: 'Which AIDC and barcode brands does Retail Solutions & Technologies supply in India?',
    a: 'Retail Solutions & Technologies (RST) supplies Retsol (our own brand manufactured in Chennai), Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi, and A-POS across India.',
  },
  {
    q: 'Where can I download official Retsol, TSC, Citizen, and Datalogic drivers?',
    a: 'Verified Windows and macOS printer drivers, OPOS utilities, and scanner configuration tools are available directly on our Drivers & Support page, backed by our technical support desk at 94426 44936.',
  },
  {
    q: 'Does RST provide sales, service, and factory support across India?',
    a: 'Yes. We operate our Chennai Head Office (RA Puram), our manufacturing facility in Senneerkuppam (Poonamallee Taluk), and six regional branches in Trichy, Bangalore, New Delhi, Mumbai, Ahmedabad, and Kolkata.',
  },
  {
    q: 'How can businesses buy in bulk or become a certified Retsol dealer?',
    a: 'Contact our sales team on +91 94426 44933, email sales@retailsolution.in, or submit the Contact Us form with enquiry type set to Sales enquiry or Dealership for pricing and partner terms.',
  },
];

export function HomePage({ onNavigate, onSelectProduct, onOpenEnquiry }: HomePageProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [categoryGroup, setCategoryGroup] = useState<CategoryGroup>('All');
  const [paused, setPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const visibleCategories =
    categoryGroup === 'All'
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.group === categoryGroup);
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      {/* Hero Banner Showcase */}
      <section
        className="bg-white border-b border-slate-200"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
          {/* Editorial Heading & Primary Action */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-7 lg:mb-9">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#0F4C81]">
                {activeSlide.eyebrow}
              </p>
              <h1
                className="font-bold text-[#0B1220] tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.35rem)' }}
              >
                {activeSlide.title}
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-4 lg:pb-1">
              <p className="text-[15px] text-slate-600 leading-relaxed">{activeSlide.subtitle}</p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('products', activeSlide.brandSlug ? { brand: activeSlide.brandSlug } : undefined)
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {activeSlide.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('drivers', activeSlide.brandSlug ? { brand: activeSlide.brandSlug } : undefined)
                  }
                  className="text-sm font-semibold text-[#0B1220] hover:text-[#0F4C81] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {activeSlide.secondaryLabel}
                </button>
              </div>
            </div>
          </div>

          {/* Flagship 16:9 Studio Campaign Banner Frame */}
          <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-[#F1F5F9]">
            <div className="aspect-[16/9] sm:aspect-[16/8.2] lg:aspect-[16/7.2] w-full overflow-hidden">
              <SafeImage
                src={activeSlide.bannerUrl}
                alt={activeSlide.title}
                loading="eager"
                className="w-full h-full object-cover object-center transition-opacity duration-300"
                fallbackLabel={activeSlide.title}
              />
            </div>

            {/* Subtle Prev/Next Controls */}
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous campaign slide"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0B1220] border border-slate-200 shadow-sm absolute left-4 top-1/2 -translate-y-1/2 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next campaign slide"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0B1220] border border-slate-200 shadow-sm absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Minimal unlabelled slide indicators */}
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#0B1220]/35 backdrop-blur-xs px-2.5 py-1.5 rounded-full"
              role="tablist"
              aria-label="Banner slides"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIdx}
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIdx ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Authorized Brand Partners Logo Strip */}
      <section className="bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 lg:py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-[#0B1220]">Explore By Brand</h2>
              <p className="text-sm text-slate-600 mt-1">
                Authorized master distributor &amp; service partner across leading global AIDC brands.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('brands')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:text-[#0B3C68] whitespace-nowrap shrink-0"
            >
              View All Brands
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {BRANDS.map((brand) => (
              <button
                key={brand.slug}
                type="button"
                onClick={() => onNavigate('products', { brand: brand.slug })}
                className="group bg-white border border-slate-200 rounded-lg h-24 px-5 flex items-center justify-center hover:border-[#0F4C81]/60 hover:shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81]"
                title={`Browse ${brand.name} products`}
              >
                <SafeImage
                  src={brand.logoUrl}
                  alt={`${brand.name} logo`}
                  className="max-h-12 max-w-[130px] w-auto object-contain transition-transform duration-150 group-hover:scale-105"
                  fallbackLabel={brand.name}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics Band */}
      <section className="bg-[#0B1220] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-800">
            {IMPACT_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`${i > 0 ? 'pt-6 sm:pt-0 lg:pl-8' : ''}`}
              >
                <p className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-white">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-sky-300 mt-1.5">{stat.label}</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore By Category (All 20 Real Categories) */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-18">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight">
                Explore By Category
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-xl">
                Complete hardware coverage from desktop thermal printing and rugged scanning to RFID
                mobility and POS terminals.
              </p>
            </div>

            {/* Segmented Interactive Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter categories by product group"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto no-scrollbar max-w-full"
            >
              {GROUPS.map((group) => {
                const active = categoryGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategoryGroup(group)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#0B1220] shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-[#0B1220]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {visibleCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onNavigate('products', { category: cat.slug })}
                className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-[#0F4C81]/50 hover:shadow-md transition-all duration-150 flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81]"
              >
                <div className="aspect-square w-full bg-white p-5 flex items-center justify-center border-b border-slate-100 overflow-hidden">
                  <SafeImage
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <p className="text-sm font-semibold text-[#0B1220] group-hover:text-[#0F4C81] leading-snug transition-colors">
                    {cat.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{cat.group}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hardware Lineup */}
      <section className="bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-18">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight">
                Popular Hardware Models
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Proven barcode printers, scanners, and RFID terminals deployed nationwide.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:text-[#0B3C68] whitespace-nowrap shrink-0"
            >
              Browse Full Catalog
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* Think Sustainability Spotlight */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] bg-[#F8FAFC] border border-slate-200 rounded-xl p-8 flex items-center justify-center overflow-hidden">
                <SafeImage
                  src="https://www.retailsolution.in/wp-content/uploads/2026/04/tcs-th-340-desttop-4-inch-ser-001.jpg"
                  alt="TSC TH DH Series Sustainable Desktop Barcode Printer"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <Leaf className="w-4 h-4" />
                <span>Environmental Sustainability</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight leading-tight">
                Think Sustainability with the TH DH Series Desktop Barcode Printer
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed max-w-xl">
                Environmental sustainability is increasingly important across modern supply chains.
                The launch of the TH DH Series Desktop Barcode Printer is a milestone in our move
                towards greener hardware—paired with our nationwide authorized E-Waste recycling
                program for obsolete printers, scanners, and POS equipment.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const th = PRODUCTS.find(
                      (p) => p.id === 'tsc-tsc-th-340' || p.model.toLowerCase().includes('th 340')
                    );
                    if (th) onSelectProduct(th);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1220] hover:bg-[#1E293B] rounded-md transition-colors whitespace-nowrap"
                >
                  Explore TH340 Series
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('ewaste')}
                  className="text-sm font-semibold text-[#0F4C81] hover:text-[#0B3C68] underline underline-offset-4 whitespace-nowrap"
                >
                  View E-Waste Policy &amp; 21 Centers
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white border border-slate-200 rounded-lg p-7 space-y-3">
              <div className="w-10 h-10 rounded-md bg-[#EFF5FB] text-[#0F4C81] flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1220]">Fast Shipping</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Experience swift and efficient dispatch across India. Your hardware orders are
                promptly processed and delivered through our regional hubs.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-7 space-y-3">
              <div className="w-10 h-10 rounded-md bg-[#EFF5FB] text-[#0F4C81] flex items-center justify-center">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1220]">Unparalleled Support Services</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dedicated engineers provide prompt installation guidance, official driver support,
                repair servicing, and ongoing technical assistance.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-7 space-y-3">
              <div className="w-10 h-10 rounded-md bg-[#EFF5FB] text-[#0F4C81] flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1220]">Revolutionary Solutions from RST</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Equip retail stores, warehouses, and manufacturing plants with industry-leading
                AIDC technology designed for accuracy and growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (AEO / GEO Structured Answers) */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81]">
                Quick Answers
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Straight answers about our hardware brands, driver downloads, pan-India branches,
                and dealer partnerships.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <h3 className="text-sm sm:text-base font-semibold text-[#0B1220]">
                        {item.q}
                      </h3>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-slate-600 leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="bg-[#F6F8FA]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight">
                Ready to equip your retail store or warehouse?
              </h2>
              <p className="text-[15px] text-slate-600">
                Join over 200,000 satisfied customers and corporate clients powered by Retail
                Solutions &amp; Technologies.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors whitespace-nowrap"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 text-sm font-semibold text-[#0B1220] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
              >
                Find a Branch Office
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
