import { useMemo, useState } from 'react';
import { Check, Phone, Recycle, Search, X } from 'lucide-react';
import { COMPANY, EWASTE_CENTERS } from '../data/siteData';

const ACCEPTED_ITEMS = [
  'Barcode Printers',
  'Receipt Printers',
  'Scanners',
  'Monitors',
  'Circuit Boards',
  'POS Machines',
  'Mobile Computers',
  'Cables & Accessories',
];

const DOS = [
  'Always look for information on the catalogue with your product for end-of-life equipment handling.',
  'Ensure that only authorized recyclers repair and handle your electronic products.',
  'Always call our E-waste Authorized Collection centers / points to dispose of end-of-life products.',
  'Always drop used electronic products, batteries, or accessories at your nearest authorized collection center.',
  'Always disconnect the battery from the product and protect any glass surface against breakage.',
];

const DONTS = [
  'Do not dismantle your electronic products on your own.',
  'Do not throw electronics into bins bearing the "Do Not Dispose" symbol.',
  'Do not give e-waste to informal or unorganized sectors such as local scrap dealers.',
  'Do not dispose of products in garbage bins alongside municipal waste destined for landfills.',
];

export function EwastePage() {
  const [search, setSearch] = useState('');

  const filteredCenters = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return EWASTE_CENTERS;
    return EWASTE_CENTERS.filter(
      (c) =>
        c.state.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.representative.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <Recycle className="w-4 h-4" />
                <span>E-Waste Programme Policy</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1220] tracking-tight">
                We Recycle Your Company’s Obsolete Barcode Printers &amp; Scanners
              </h1>
              <p className="text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                Responsible disposal protects the environment and ensures compliance with e-waste
                handling guidelines. Drop off obsolete AIDC and IT hardware at any of our 21
                authorized collection centers nationwide.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs font-semibold text-slate-500">Toll-Free Recycling Helpline</p>
              <a
                href={`tel:${COMPANY.tollFreeEwaste.replace(/-/g, '')}`}
                className="inline-flex items-center gap-2 text-2xl font-bold font-mono-num text-[#0F4C81] mt-1 hover:underline"
              >
                <Phone className="w-5 h-5" />
                {COMPANY.tollFreeEwaste}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 space-y-12">
        {/* Accepted Items */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#0B1220]">
            We Accept the Following IT Items for Recycling
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ACCEPTED_ITEMS.map((item) => (
              <div
                key={item}
                className="bg-white border border-slate-200 rounded-lg px-4 py-3.5 text-sm font-semibold text-[#0B1220]"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* Do's and Don'ts */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
            <h2 className="text-lg font-bold text-emerald-900">Do’s</h2>
            <ul className="space-y-3">
              {DOS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
            <h2 className="text-lg font-bold text-red-900">Don’ts</h2>
            <ul className="space-y-3">
              {DONTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <X className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Collection Centers Table */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#0B1220]">
                E-Waste Authorized Collection Centers ({EWASTE_CENTERS.length})
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Search by state, city, address, or authorized representative.
              </p>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search state or city..."
                aria-label="Search e-waste collection centers"
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4 w-14">No.</th>
                    <th className="py-3.5 px-4">State</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4">Address</th>
                    <th className="py-3.5 px-4">Representative</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">Toll Free</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {filteredCenters.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 px-4 text-center text-slate-500">
                        No collection centers match "{search}". Call our toll-free helpline at{' '}
                        <span className="font-mono-num">{COMPANY.tollFreeEwaste}</span>.
                      </td>
                    </tr>
                  ) : (
                    filteredCenters.map((c) => (
                      <tr key={c.slNo} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-3.5 px-4 font-mono-num text-slate-500">{c.slNo}</td>
                        <td className="py-3.5 px-4 font-semibold text-[#0B1220] whitespace-nowrap">
                          {c.state}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">{c.location}</td>
                        <td className="py-3.5 px-4 text-slate-600 max-w-xs leading-relaxed">
                          {c.address}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                          {c.representative}
                        </td>
                        <td className="py-3.5 px-4 font-mono-num text-slate-700 whitespace-nowrap">
                          <a href={`tel:${c.contact}`} className="hover:text-[#0F4C81]">
                            {c.contact}
                          </a>
                        </td>
                        <td className="py-3.5 px-4 font-mono-num text-slate-600 whitespace-nowrap">
                          {c.tollFree}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
