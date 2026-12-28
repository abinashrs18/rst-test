import { useMemo, useState } from 'react';
import { Download, ExternalLink, Search, Phone } from 'lucide-react';
import { BRANDS, COMPANY, DRIVERS } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface DriversPageProps {
  initialBrand?: string;
}

const DRIVER_BRAND_SLUGS = ['all', 'retsol', 'tsc', 'citizen', 'datalogic', 'mindeo', 'urovo'];

export function DriversPage({ initialBrand }: DriversPageProps) {
  const [selectedBrand, setSelectedBrand] = useState(
    initialBrand && DRIVER_BRAND_SLUGS.includes(initialBrand) ? initialBrand : 'all'
  );
  const [query, setQuery] = useState('');

  const filteredDrivers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DRIVERS.filter((d) => {
      if (selectedBrand !== 'all' && d.brandSlug !== selectedBrand) return false;
      if (q) {
        return (
          d.model.toLowerCase().includes(q) ||
          d.brandName.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.osSupport.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedBrand, query]);

  const activeBrand = BRANDS.find((b) => b.slug === selectedBrand);

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2.5">
              <p className="text-xs font-semibold text-[#0F4C81]">Support &amp; Utilities</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1220] tracking-tight">
                {activeBrand ? `Drivers for ${activeBrand.name}` : 'Download Drivers & Support'}
              </h1>
              <p className="text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                Access verified Windows printer drivers, OPOS utilities, configuration tools, and
                official manufacturer support portals for all hardware distributed by RST.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right text-sm text-slate-600 space-y-1">
              <p className="font-semibold text-[#0B1220]">Need installation assistance?</p>
              <a
                href={`tel:${COMPANY.phonePrimary.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-[#0F4C81] hover:underline"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phonePrimary}
              </a>
              <p className="text-xs text-slate-500">{COMPANY.hours}</p>
            </div>
          </div>

          {/* Search & Brand Tabs */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model (e.g., RTP-82UE, TTP-244, CL-E321, QD2590)..."
                aria-label="Search drivers by model"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F8FAFC] border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:bg-white"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter drivers by brand"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
            >
              {DRIVER_BRAND_SLUGS.map((slug) => {
                const label =
                  slug === 'all' ? 'All Brands' : BRANDS.find((b) => b.slug === slug)?.name || slug;
                const active = selectedBrand === slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedBrand(slug)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 border ${
                      active
                        ? 'bg-[#0F4C81] text-white border-[#0F4C81]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0B1220]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 lg:py-12">
        <div className="mb-4 text-sm text-slate-600 tabular-nums">
          Showing <span className="font-semibold text-[#0B1220]">{filteredDrivers.length}</span>{' '}
          driver resources
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">Brand</th>
                  <th className="py-3.5 px-5">Model / Utility</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Supported OS</th>
                  <th className="py-3.5 px-5">Source</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredDrivers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 px-5 text-center text-slate-500">
                      No drivers match "{query}". Try another model number or contact our support
                      desk at <span className="font-mono-num">{COMPANY.phonePrimary}</span>.
                    </td>
                  </tr>
                ) : (
                  filteredDrivers.map((drv) => {
                    const brandObj = BRANDS.find((b) => b.slug === drv.brandSlug);
                    return (
                      <tr key={drv.id} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2.5">
                            {brandObj && (
                              <SafeImage
                                src={brandObj.logoUrl}
                                alt={drv.brandName}
                                className="h-5 w-14 object-contain object-left hidden sm:block"
                                fallbackLabel={drv.brandName}
                              />
                            )}
                            <span className="font-semibold text-[#0B1220] sm:sr-only">
                              {drv.brandName}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#0B1220]">{drv.model}</td>
                        <td className="py-4 px-5 text-slate-600">{drv.category}</td>
                        <td className="py-4 px-5 text-slate-600 font-mono-num text-xs">
                          {drv.osSupport}
                        </td>
                        <td className="py-4 px-5 text-xs text-slate-500">{drv.fileType}</td>
                        <td className="py-4 px-5 text-right">
                          <a
                            href={drv.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F4C81] bg-[#EFF5FB] hover:bg-[#0F4C81] hover:text-white rounded-md transition-colors whitespace-nowrap"
                          >
                            {drv.directDownload ? (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                Download ZIP
                              </>
                            ) : (
                              <>
                                <ExternalLink className="w-3.5 h-3.5" />
                                Download
                              </>
                            )}
                          </a>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
