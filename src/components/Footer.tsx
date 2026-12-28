import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { PageRoute } from '../types';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (route: PageRoute, opts?: { brand?: string; category?: string }) => void;
  onOpenEnquiry: () => void;
}

const DRIVER_BRANDS = [
  { label: 'Drivers for TSC', slug: 'tsc' },
  { label: 'Drivers for Citizen', slug: 'citizen' },
  { label: 'Drivers for Datalogic', slug: 'datalogic' },
  { label: 'Drivers for Mindeo', slug: 'mindeo' },
  { label: 'Drivers for Retsol', slug: 'retsol' },
  { label: 'Drivers for Urovo', slug: 'urovo' },
];

export function Footer({ onNavigate, onOpenEnquiry }: FooterProps) {
  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-slate-800">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center bg-white rounded-md px-3.5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={COMPANY.name}
            >
              <SafeImage
                src={COMPANY.logoUrl}
                alt={COMPANY.name}
                className="h-7 w-auto object-contain"
                fallbackLabel="RST"
              />
            </button>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Trusted AIDC solutions provider offering barcode scanners, barcode printers, thermal
              receipt printers, POS machines, heavy-duty cash drawers, and mobile computers for
              efficient data capture and business operations.
            </p>
            <div className="flex items-center gap-5 pt-1 text-sm text-slate-400">
              <a
                href={COMPANY.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
              <a
                href={COMPANY.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={COMPANY.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={COMPANY.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Menu Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="hover:text-white transition-colors"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('brands')}
                  className="hover:text-white transition-colors"
                >
                  Explore By Brand
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ewaste')}
                  className="hover:text-white transition-colors"
                >
                  E-Waste Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Drivers Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Download Drivers &amp; Support
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {DRIVER_BRANDS.map((b) => (
                <li key={b.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate('drivers', { brand: b.slug })}
                    className="hover:text-white transition-colors"
                  >
                    {b.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3.5 text-sm text-slate-400">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">Head Office</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-slate-500" />
              <p className="leading-relaxed">{COMPANY.headOfficeAddress}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0 text-slate-500" />
              <a
                href={`tel:${COMPANY.phonePrimary.replace(/\s+/g, '')}`}
                className="font-mono-num hover:text-white transition-colors"
              >
                {COMPANY.phonePrimary}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0 text-slate-500" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors">
                {COMPANY.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 shrink-0 text-slate-500" />
              <span>{COMPANY.hours}</span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="text-sm font-semibold text-sky-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                Request a Sales Quote
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>Copyright © {new Date().getFullYear()} Retail Solutions &amp; Technologies. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href={COMPANY.mobileHref} className="font-mono-num hover:text-slate-300 transition-colors">
              Sales {COMPANY.mobile}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
