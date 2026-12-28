import { useEffect, useState, FormEvent } from 'react';
import { X, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/siteData';

interface EnquiryModalProps {
  open: boolean;
  defaultProduct?: string;
  onClose: () => void;
}

const PRODUCT_OPTIONS = [
  'Barcode Printers',
  'Barcode Scanners',
  'Cash Drawers',
  'POS Machines',
  'Ribbons/Labels',
  'Mobile Computers & RFID',
  'BarTender Software',
];

export function EnquiryModal({ open, defaultProduct, onClose }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState(defaultProduct || 'Barcode Printers');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setProduct(defaultProduct || 'Barcode Printers');
      setSubmitted(false);
      setError('');
    }
  }, [open, defaultProduct]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1220]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-[#F8FAFC]">
          <div>
            <h2 id="enquiry-title" className="text-lg font-bold text-[#0B1220]">
              Request a Product Quote
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Speak directly with our Chennai sales &amp; technical team.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 transition-colors"
            aria-label="Close enquiry dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0B1220]">Enquiry Received</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="font-semibold text-[#0B1220]">{name}</span>. Our team has
              logged your request for{' '}
              <span className="font-semibold text-[#0B1220]">{product}</span> and will reach out to{' '}
              <span className="font-mono-num">{phone}</span> shortly.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="px-3.5 py-2.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enq-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  id="enq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
                />
              </div>
              <div>
                <label htmlFor="enq-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Company Name
                </label>
                <input
                  id="enq-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Organization (optional)"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enq-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  id="enq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
                />
              </div>
              <div>
                <label htmlFor="enq-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="enq-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm font-mono-num bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="enq-product" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Select Product Category / Model
              </label>
              <input
                id="enq-product"
                list="rst-product-list"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
              />
              <datalist id="rst-product-list">
                {PRODUCT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="enq-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Quantity &amp; Requirements
              </label>
              <textarea
                id="enq-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us the units required, delivery city, or software integration details..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors"
            >
              Submit Enquiry
            </button>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <a
                href={COMPANY.mobileHref}
                className="inline-flex items-center gap-1.5 font-mono-num font-medium hover:text-[#0F4C81]"
              >
                <Phone className="w-3.5 h-3.5" />
                Call {COMPANY.mobile}
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#0F4C81]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp {COMPANY.mobile}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
