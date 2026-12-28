import { ArrowRight, Download } from 'lucide-react';
import { BRANDS, PRODUCTS } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface BrandsPageProps {
  onNavigate: (route: PageRoute, opts?: { brand?: string; category?: string }) => void;
}

export function BrandsPage({ onNavigate }: BrandsPageProps) {
  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
          <p className="text-xs font-semibold text-[#0F4C81] mb-2">Authorized Distribution Network</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1220] tracking-tight max-w-2xl">
            Explore By Brand
          </h1>
          <p className="text-[15px] text-slate-600 mt-3 max-w-2xl leading-relaxed">
            Retail Solutions &amp; Technologies partners with global leaders in barcode printing,
            optical scanning, POS terminals, RFID mobility, and labeling software—backed by genuine
            warranty support across India.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRANDS.map((brand) => {
            const count = PRODUCTS.filter((p) => p.brandSlug === brand.slug).length;
            return (
              <div
                key={brand.slug}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#0F4C81]/50 hover:shadow-sm transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="h-14 w-36 flex items-center justify-start">
                      <SafeImage
                        src={brand.logoUrl}
                        alt={`${brand.name} logo`}
                        className="max-h-12 max-w-[140px] w-auto object-contain object-left"
                        fallbackLabel={brand.name}
                      />
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <span className="font-medium text-slate-700">{brand.origin}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="tabular-nums">
                        {brand.categories.length}{' '}
                        {brand.categories.length === 1 ? 'category' : 'categories'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#0B1220]">{brand.name}</h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{brand.summary}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('products', { brand: brand.slug })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors whitespace-nowrap"
                  >
                    {count > 0 ? `View All ${count} ${count === 1 ? 'Model' : 'Models'}` : 'Explore Range'}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {brand.driverSupported && (
                    <button
                      type="button"
                      onClick={() => onNavigate('drivers', { brand: brand.slug })}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#0F4C81] transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      Download Drivers
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
