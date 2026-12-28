import { Cpu, ShieldCheck, Wrench } from 'lucide-react';
import { BRANDS, COMPANY, IMPACT_STATS } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute, opts?: { brand?: string; category?: string }) => void;
  onOpenEnquiry: () => void;
}

export function AboutPage({ onNavigate, onOpenEnquiry }: AboutPageProps) {
  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Header & Real Corporate Photo */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#0F4C81]">About Us</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1220] tracking-tight leading-tight">
                Engineering reliable AIDC &amp; retail automation infrastructure across India
              </h1>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                At Retail Solutions &amp; Technologies, we believe in pushing boundaries and
                challenging the status quo—constantly innovating to provide advanced and efficient
                data capture solutions for our clients.
              </p>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                With over a decade of experience in the industry, we have established ourselves as a
                trusted master distributor and solution provider delivering barcode scanners,
                thermal receipt printers, industrial label printers, POS machines, heavy-duty cash
                drawers, and rugged mobile computers designed to optimize productivity and enhance
                customer experience.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors"
                >
                  Partner With Us
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 text-sm font-semibold text-[#0B1220] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                >
                  Our Offices
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={COMPANY.aboutHeroUrl}
                  alt="Retail Solutions & Technologies operations"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-[#0B1220] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x divide-slate-800">
            {IMPACT_STATS.map((stat, i) => (
              <div key={stat.label} className={i > 0 ? 'lg:pl-8' : ''}>
                <p className="text-3xl sm:text-4xl font-bold tabular-nums">{stat.value}</p>
                <p className="text-sm font-semibold text-sky-300 mt-1">{stat.label}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#0F4C81]">01. Our Mission</p>
            <h2 className="text-2xl font-bold text-[#0B1220]">
              Transforming how businesses operate
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              At RST, we are committed to providing innovative solutions that transform the way
              businesses operate. Whether you are a small independent retailer or a multi-location
              enterprise, we bring the hardware inventory, engineering expertise, and field support
              required to help you scale accurately and dependably.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#0F4C81]">02. Industry Vision</p>
            <h2 className="text-2xl font-bold text-[#0B1220]">
              Setting the standard for dependable AIDC
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              We strive to deliver modern, energy-conscious hardware backed by exceptional after-sales
              service, direct technical support, nationwide authorized e-waste recycling, and
              long-term partnerships with the world’s leading automation manufacturers.
            </p>
          </div>
        </div>
      </section>

      {/* Why RST */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight mb-8">
            Why Retail Solutions &amp; Technologies?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-slate-200 rounded-lg p-7 space-y-3 bg-[#F8FAFC]">
              <ShieldCheck className="w-6 h-6 text-[#0F4C81]" />
              <h3 className="text-lg font-bold text-[#0B1220]">Expert Support</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reliable expertise and support from RST’s experienced engineers, ensuring seamless
                setup and solutions tailored to your operational needs.
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-7 space-y-3 bg-[#F8FAFC]">
              <Wrench className="w-6 h-6 text-[#0F4C81]" />
              <h3 className="text-lg font-bold text-[#0B1220]">Well Maintained Services</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Prompt, well-maintained repair and replacement servicing from RST, delivering
                consistent uptime and long-term reliability across every shift.
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-7 space-y-3 bg-[#F8FAFC]">
              <Cpu className="w-6 h-6 text-[#0F4C81]" />
              <h3 className="text-lg font-bold text-[#0B1220]">Modern Research Technology</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bringing modern AIDC, RFID, and sustainable thermal printing advancements to Indian
                retailers, logistics hubs, and manufacturers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <h2 className="text-lg font-bold text-[#0B1220] mb-5">Brands We Represent</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {BRANDS.map((brand) => (
            <button
              key={brand.slug}
              type="button"
              onClick={() => onNavigate('products', { brand: brand.slug })}
              className="bg-white border border-slate-200 rounded-lg h-20 px-4 flex items-center justify-center hover:border-[#0F4C81]/50 transition-colors"
            >
              <SafeImage
                src={brand.logoUrl}
                alt={brand.name}
                className="max-h-10 max-w-[120px] w-auto object-contain"
              />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
