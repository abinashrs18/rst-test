import { useMemo, useState } from 'react';
import { LayoutGrid, List, Search, X } from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS } from '../data/siteData';
import { CategoryGroup, ProductItem } from '../types';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface ProductsPageProps {
  initialBrand?: string;
  initialCategory?: string;
  initialSearch?: string;
  onSelectProduct: (product: ProductItem) => void;
  onOpenEnquiry: (preselect?: string) => void;
}

const GROUPS: CategoryGroup[] = ['All', 'Printers', 'Scanners', 'POS & Mobility', 'Software'];

export function ProductsPage({
  initialBrand,
  initialCategory,
  initialSearch,
  onSelectProduct,
  onOpenEnquiry,
}: ProductsPageProps) {
  const [search, setSearch] = useState(initialSearch || '');
  const [selectedBrand, setSelectedBrand] = useState(initialBrand || 'all');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [selectedGroup, setSelectedGroup] = useState<CategoryGroup>('All');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const activeBrandObj = BRANDS.find((b) => b.slug === selectedBrand);
  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory);

  const brandCategories = useMemo(() => {
    if (selectedBrand === 'all') return [];
    const counts = new Map<string, { count: number; sampleImg: string }>();
    PRODUCTS.forEach((p) => {
      if (p.brandSlug !== selectedBrand) return;
      const cur = counts.get(p.categorySlug);
      if (cur) {
        cur.count += 1;
      } else {
        counts.set(p.categorySlug, { count: 1, sampleImg: p.imageUrl });
      }
    });
    return CATEGORIES.filter((c) => counts.has(c.slug)).map((c) => ({
      ...c,
      count: counts.get(c.slug)!.count,
      previewImg: counts.get(c.slug)!.sampleImg || c.imageUrl,
    }));
  }, [selectedBrand]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedBrand !== 'all' && p.brandSlug !== selectedBrand) return false;
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (selectedGroup !== 'All' && p.group !== selectedGroup) return false;
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.brandName.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, selectedBrand, selectedCategory, selectedGroup]);

  const clearFilters = () => {
    setSearch('');
    setSelectedBrand('all');
    setSelectedCategory('all');
    setSelectedGroup('All');
  };

  const hasFilters =
    search.trim() !== '' ||
    selectedBrand !== 'all' ||
    selectedCategory !== 'all' ||
    selectedGroup !== 'All';

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 lg:py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#0F4C81]">Hardware &amp; Software Catalog</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1220] tracking-tight">
                {activeBrandObj
                  ? `${activeBrandObj.name} Products`
                  : activeCategoryObj
                    ? activeCategoryObj.name
                    : 'All AIDC & POS Products'}
              </h1>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                {activeBrandObj
                  ? activeBrandObj.summary
                  : activeCategoryObj
                    ? activeCategoryObj.description
                    : 'Browse barcode printers, receipt printers, rugged scanners, mobile computers, RFID terminals, POS machines, and BarTender labeling software.'}
              </p>
            </div>
            {activeBrandObj && (
              <div className="bg-white border border-slate-200 rounded-lg px-5 py-3 shrink-0">
                <SafeImage
                  src={activeBrandObj.logoUrl}
                  alt={`${activeBrandObj.name} logo`}
                  className="h-10 w-auto object-contain"
                />
              </div>
            )}
          </div>

          {/* Brand Category Quick Cards */}
          {activeBrandObj && brandCategories.length > 1 && (
            <div className="mt-8 pt-7 border-t border-slate-100">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-sm font-bold text-[#0B1220]">
                  {activeBrandObj.name} Categories
                </h2>
                {selectedCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className="text-xs font-semibold text-[#0F4C81] hover:underline"
                  >
                    Show All {brandCategories.reduce((sum, c) => sum + c.count, 0)} Models
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                {brandCategories.map((cat) => {
                  const isActive = selectedCategory === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() =>
                        setSelectedCategory(isActive ? 'all' : cat.slug)
                      }
                      className={`group rounded-lg p-3.5 text-left border transition-all flex flex-col items-center text-center gap-2.5 ${
                        isActive
                          ? 'bg-[#EFF5FB] border-[#0F4C81] ring-1 ring-[#0F4C81]'
                          : 'bg-white border-slate-200 hover:border-[#0F4C81]/50 hover:shadow-xs'
                      }`}
                    >
                      <div className="w-20 h-20 flex items-center justify-center">
                        <SafeImage
                          src={cat.previewImg}
                          alt={`${activeBrandObj.name} ${cat.name}`}
                          className="w-full h-full object-contain transition-transform duration-150 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#0B1220] leading-snug">
                          {cat.name}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                          {cat.count} {cat.count === 1 ? 'model' : 'models'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Search & Group Controls */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search model, brand, or category..."
                aria-label="Search products"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8FAFC] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81] focus:bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto no-scrollbar max-w-full"
                role="tablist"
                aria-label="Filter by product group"
              >
                {GROUPS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    role="tab"
                    aria-selected={selectedGroup === g}
                    onClick={() => {
                      setSelectedGroup(g);
                      setSelectedCategory('all');
                    }}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selectedGroup === g
                        ? 'bg-white text-[#0B1220] shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-[#0B1220]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <div className="hidden sm:flex items-center border border-slate-200 rounded-md overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setLayout('grid')}
                  aria-label="Grid view"
                  aria-pressed={layout === 'grid'}
                  className={`p-2 transition-colors ${
                    layout === 'grid' ? 'bg-slate-100 text-[#0B1220]' : 'text-slate-500 hover:text-[#0B1220]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('list')}
                  aria-label="List view"
                  aria-pressed={layout === 'list'}
                  className={`p-2 transition-colors ${
                    layout === 'list' ? 'bg-slate-100 text-[#0B1220]' : 'text-slate-500 hover:text-[#0B1220]'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Layout */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-5">
              <div>
                <label htmlFor="filter-brand" className="block text-xs font-semibold text-slate-700 mb-2">
                  Filter by Brand
                </label>
                <select
                  id="filter-brand"
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                >
                  <option value="all">All Brands ({BRANDS.length})</option>
                  {BRANDS.map((b) => (
                    <option key={b.slug} value={b.slug}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-category" className="block text-xs font-semibold text-slate-700 mb-2">
                  Filter by Category
                </label>
                <select
                  id="filter-category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                >
                  <option value="all">All Categories ({CATEGORIES.length})</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear All Filters
                </button>
              )}
            </div>

            {/* Category Quick Help Box */}
            <div className="bg-[#0B1220] text-white rounded-lg p-5 space-y-3">
              <h3 className="text-sm font-bold">Need help choosing hardware?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Our engineers recommend the right printer, scanner, or RFID setup for your daily
                volume and software environment.
              </p>
              <button
                type="button"
                onClick={() => onOpenEnquiry(activeCategoryObj?.name || activeBrandObj?.name)}
                className="w-full py-2.5 text-xs font-semibold bg-white text-[#0B1220] hover:bg-slate-100 rounded-md transition-colors"
              >
                Speak With Sales
              </button>
            </div>
          </aside>

          {/* Product Results */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5 text-sm text-slate-600">
              <p className="tabular-nums">
                Showing <span className="font-semibold text-[#0B1220]">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'model' : 'models'}
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
                <h3 className="text-lg font-bold text-[#0B1220]">No matching models in view</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  We stock additional models across all {CATEGORIES.length} categories and{' '}
                  {BRANDS.length} partner brands. Reset your filters or send an enquiry for exact
                  part availability.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="px-4 py-2 text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-[#0B1220] rounded-md transition-colors"
                  >
                    Reset Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(activeCategoryObj?.name || activeBrandObj?.name)}
                    className="px-4 py-2 text-sm font-semibold bg-[#0F4C81] hover:bg-[#0B3C68] text-white rounded-md transition-colors"
                  >
                    Enquire for Availability
                  </button>
                </div>
              </div>
            ) : layout === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={onSelectProduct}
                    layout="grid"
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={onSelectProduct}
                    layout="list"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
