import {
  ArrowLeft,
  Check,
  Download,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRANDS, COMPANY, PRODUCTS } from '../data/siteData';
import { PageRoute, ProductItem } from '../types';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  product: ProductItem;
  onBack: () => void;
  onNavigate: (route: PageRoute, opts?: { brand?: string; category?: string }) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenEnquiry: (preselect?: string) => void;
}

export function ProductDetailPage({
  product,
  onBack,
  onNavigate,
  onSelectProduct,
  onOpenEnquiry,
}: ProductDetailPageProps) {
  const brand = BRANDS.find((b) => b.slug === product.brandSlug);
  const related = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.categorySlug === product.categorySlug || p.brandSlug === product.brandSlug)
  ).slice(0, 3);

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-medium text-[#0B1220] hover:text-[#0F4C81]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </button>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <button
            type="button"
            onClick={() => onNavigate('products', { brand: product.brandSlug })}
            className="hover:text-[#0F4C81]"
          >
            {product.brandName}
          </button>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <button
            type="button"
            onClick={() => onNavigate('products', { category: product.categorySlug })}
            className="hover:text-[#0F4C81]"
          >
            {product.categoryName}
          </button>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span className="font-semibold text-[#0B1220] truncate">{product.model}</span>
        </div>
      </div>

      {/* Main Product View */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Studio Product Image */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 aspect-square flex items-center justify-center">
              <SafeImage
                src={product.imageUrl}
                alt={product.name}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Specifications & Actions */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#0F4C81]">{product.brandName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.categoryName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{product.model}</span>
                </div>
                {brand && (
                  <SafeImage
                    src={brand.logoUrl}
                    alt={`${brand.name} logo`}
                    className="h-7 w-auto object-contain"
                  />
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1220] tracking-tight leading-tight">
                {product.name}
              </h1>

              <p className="text-[15px] text-slate-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Primary Actions */}
            <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(`${product.name} (${product.brandName})`)}
                  className="flex-1 py-3 px-6 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors whitespace-nowrap"
                >
                  Request Price &amp; Availability
                </button>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-[#0B1220] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Sales
                </a>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                <a
                  href={COMPANY.mobileHref}
                  className="inline-flex items-center gap-1.5 font-mono-num font-medium hover:text-[#0F4C81]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {COMPANY.mobile}
                </a>
                {product.driverUrl ? (
                  <a
                    href={product.driverUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F4C81] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Driver / Utility
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('drivers', { brand: product.brandSlug })}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F4C81] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Brand Driver Support
                  </button>
                )}
              </div>
            </div>

            {/* Key Highlights */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-[#0B1220]">Key Highlights</h2>
              <ul className="space-y-2.5">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#0F4C81] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Table */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-[#0B1220]">Technical Specifications</h2>
              <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <dl className="divide-y divide-slate-200">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                    >
                      <dt className="sm:col-span-5 font-medium text-slate-500">{spec.label}</dt>
                      <dd className="sm:col-span-7 font-semibold text-[#0B1220] tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Related Hardware */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-[#0B1220] mb-6">Related Hardware</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} onSelect={onSelectProduct} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
