import { FormEvent, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Handshake,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { COMPANY, OFFICES } from '../data/siteData';

type EnquiryType =
  | 'Sales enquiry'
  | 'Service request'
  | 'Supplier enquiry'
  | 'Dealership';

type UserRole = 'Business / End user' | 'Dealer / Reseller' | 'System integrator';

const STATE_ORDER = [
  'All locations',
  'Tamil Nadu',
  'Karnataka',
  'Delhi',
  'Maharashtra',
  'Gujarat',
  'West Bengal',
];

export function ContactPage() {
  const [stateFilter, setStateFilter] = useState('All locations');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cityState, setCityState] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Sales enquiry');
  const [role, setRole] = useState<UserRole>('Business / End user');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const formSectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const stateCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All locations': OFFICES.length };
    for (const office of OFFICES) {
      counts[office.state] = (counts[office.state] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleOffices = useMemo(() => {
    if (stateFilter === 'All locations') return OFFICES;
    return OFFICES.filter((office) => office.state === stateFilter);
  }, [stateFilter]);

  const jumpToForm = (type: EnquiryType) => {
    setEnquiryType(type);
    setSent(false);
    setError('');
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => nameInputRef.current?.focus(), 400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="bg-[#F6F8FA] min-h-screen">
      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81] mb-2.5">
            Contact Us
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B1220] tracking-tight leading-tight">
            Get in touch with us
          </h1>
          <p className="text-[15px] sm:text-base text-slate-600 mt-3.5 max-w-2xl leading-relaxed">
            Reach our sales, service or supplier teams, or visit one of our offices across India.
            Working hours are Monday to Saturday, 10 AM to 7 PM.
          </p>
        </div>
      </section>

      {/* 3 Direct Enquiry Cards */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 lg:pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Sales Enquiry */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#EFF5FB] text-[#0F4C81] flex items-center justify-center">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0B1220]">Sales Enquiry</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Product quotes, bulk orders and demos.
                </p>
              </div>
              <div className="pt-2 space-y-2 text-sm text-slate-700">
                <a
                  href={COMPANY.salesPhoneHref}
                  className="flex items-center gap-2 font-mono-num font-semibold text-[#0B1220] hover:text-[#0F4C81] transition-colors"
                >
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{COMPANY.salesPhone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2 text-slate-600 hover:text-[#0F4C81] transition-colors"
                >
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate">{COMPANY.email}</span>
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => jumpToForm('Sales enquiry')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors whitespace-nowrap"
            >
              Sales Enquiry
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Service Enquiry */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#EFF5FB] text-[#0F4C81] flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0B1220]">Service Enquiry</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Repairs, installation and technical support.
                </p>
              </div>
              <div className="pt-2 space-y-2 text-sm text-slate-700">
                <a
                  href={COMPANY.servicePhoneHref}
                  className="flex items-center justify-between gap-2 group"
                >
                  <span className="inline-flex items-center gap-2 font-mono-num font-semibold text-[#0B1220] group-hover:text-[#0F4C81] transition-colors">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    {COMPANY.servicePhone}
                  </span>
                  <span className="text-xs text-slate-500">English / Hindi</span>
                </a>
                <a
                  href={COMPANY.servicePhoneHref}
                  className="flex items-center justify-between gap-2 group"
                >
                  <span className="inline-flex items-center gap-2 font-mono-num font-semibold text-[#0B1220] group-hover:text-[#0F4C81] transition-colors">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    {COMPANY.servicePhone}
                  </span>
                  <span className="text-xs text-slate-500">English / Tamil</span>
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => jumpToForm('Service request')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F4C81] bg-[#EFF5FB] hover:bg-sky-100 rounded-md transition-colors whitespace-nowrap"
            >
              Service Request
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Supplier Enquiry */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#EFF5FB] text-[#0F4C81] flex items-center justify-center">
                <Handshake className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0B1220]">Supplier Enquiry</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Supply components or materials to Retsol.
                </p>
              </div>
              <div className="pt-2 space-y-2 text-sm text-slate-700">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2 text-slate-600 hover:text-[#0F4C81] transition-colors"
                >
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate">{COMPANY.email}</span>
                </a>
                <a
                  href={COMPANY.salesPhoneHref}
                  className="flex items-center gap-2 font-mono-num font-semibold text-[#0B1220] hover:text-[#0F4C81] transition-colors"
                >
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{COMPANY.salesPhone}</span>
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => jumpToForm('Supplier enquiry')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F4C81] bg-[#EFF5FB] hover:bg-sky-100 rounded-md transition-colors whitespace-nowrap"
            >
              Supplier Enquiry
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Offices Across India */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="flex flex-col gap-5 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81] mb-1.5">
              Our Offices
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight">
              Offices across India
            </h2>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Filter offices by state"
          >
            {STATE_ORDER.map((state) => {
              const active = stateFilter === state;
              const count = stateCounts[state] ?? 0;
              return (
                <button
                  key={state}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStateFilter(state)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    active
                      ? 'bg-[#0B1220] text-white border-[#0B1220]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0B1220]'
                  }`}
                >
                  {state} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleOffices.map((office) => (
            <article
              key={office.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              {office.mapEmbedUrl && (
                <div className="relative h-52 w-full bg-slate-100 border-b border-slate-200">
                  <iframe
                    src={office.mapEmbedUrl}
                    title={`${office.type} - ${office.city} map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              )}

              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="space-y-2.5">
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    <span className="font-semibold text-[#0F4C81]">
                      {office.type === 'Branch Office' ? 'Branch' : office.type}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{office.state}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0B1220]">{office.city}</h3>

                  <div className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                    <span>{office.address}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {office.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {office.phoneHref ? (
                          <a
                            href={office.phoneHref}
                            className="font-mono-num font-medium text-[#0B1220] hover:text-[#0F4C81]"
                          >
                            {office.phone}
                          </a>
                        ) : (
                          <span className="font-mono-num">{office.phone}</span>
                        )}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <a
                        href={`mailto:${office.email}`}
                        className="hover:text-[#0F4C81] font-medium truncate"
                      >
                        {office.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{office.hours}</span>
                    </div>
                  </div>

                  {office.directionsUrl && (
                    <a
                      href={office.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F4C81] bg-[#EFF5FB] hover:bg-sky-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Get directions
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Write to us / Contact Form */}
      <section
        ref={formSectionRef}
        id="contact-form"
        className="bg-white border-y border-slate-200 scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                  Write to us
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220] tracking-tight">
                  Send a message
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5 leading-relaxed">
                  Share your requirement and our team will contact you with pricing, stock
                  availability, or service scheduling.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => jumpToForm('Supplier enquiry')}
                  className="w-full text-left p-4 rounded-lg border border-slate-200 bg-[#F6F8FA] hover:border-[#0F4C81] transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-bold text-[#0B1220]">Supplier enquiry</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Partner with us as a supplier
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0F4C81] shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => jumpToForm('Dealership')}
                  className="w-full text-left p-4 rounded-lg border border-slate-200 bg-[#F6F8FA] hover:border-[#0F4C81] transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-bold text-[#0B1220]">Become a dealer</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Dealer network across India
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0F4C81] shrink-0" />
                </button>
              </div>

              <div className="p-5 rounded-xl bg-[#0B1220] text-white space-y-4">
                <div>
                  <p className="text-sm font-bold">Need help choosing?</p>
                  <p className="text-xs text-slate-300 mt-1">
                    Talk to our product experts directly.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={COMPANY.salesPhoneHref}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold font-mono-num text-[#0B1220] bg-white hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {COMPANY.salesPhone}
                  </a>
                  <a
                    href={COMPANY.salesWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>25+ years in AIDC industry</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>2,00,000+ customers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Dedicated service support</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-[#F6F8FA] border border-slate-200 rounded-xl p-6 sm:p-8">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#0B1220]">Contact form</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Share your requirement and our sales team will contact you.
                  </p>
                </div>

                {sent ? (
                  <div className="py-10 text-center space-y-3 bg-white border border-slate-200 rounded-lg px-6">
                    <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
                    <h4 className="text-xl font-bold text-[#0B1220]">Thank you!</h4>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Your enquiry has been received. Our team will contact you shortly.
                    </p>
                    <p className="text-xs text-slate-500">
                      Reference: {enquiryType} · {role}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setPhone('');
                        setEmail('');
                        setCityState('');
                        setMessage('');
                      }}
                      className="mt-3 px-4 py-2 text-sm font-semibold text-[#0F4C81] bg-[#EFF5FB] rounded-md hover:bg-sky-100 transition-colors"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {error && (
                      <div
                        role="alert"
                        className="px-4 py-2.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-md"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="c-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Full name *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="c-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="c-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Phone *
                        </label>
                        <input
                          id="c-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="+91"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm font-mono-num bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="c-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="c-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="c-city"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          City / State
                        </label>
                        <input
                          id="c-city"
                          name="state"
                          type="text"
                          placeholder="Chennai, Tamil Nadu"
                          value={cityState}
                          onChange={(e) => setCityState(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="c-type"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Enquiry type
                        </label>
                        <select
                          id="c-type"
                          name="product"
                          value={enquiryType}
                          onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                        >
                          <option value="Sales enquiry">Sales enquiry</option>
                          <option value="Service request">Service request</option>
                          <option value="Supplier enquiry">Supplier enquiry</option>
                          <option value="Dealership">Dealership</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="c-role"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          I am a
                        </label>
                        <select
                          id="c-role"
                          name="role"
                          value={role}
                          onChange={(e) => setRole(e.target.value as UserRole)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                        >
                          <option value="Business / End user">Business / End user</option>
                          <option value="Dealer / Reseller">Dealer / Reseller</option>
                          <option value="System integrator">System integrator</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="c-msg"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="c-msg"
                        name="msg"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your use case"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3C68] rounded-md transition-colors whitespace-nowrap"
                    >
                      Send Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Dealer CTA Banner */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="bg-[#0B1220] text-white rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Become a certified Retsol Dealer.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Partner with Retsol for competitive margins, ready stock and service support.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => jumpToForm('Dealership')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1220] bg-white hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Apply as Dealer
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={COMPANY.salesPhoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold font-mono-num text-white border border-white/25 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" />
              Call {COMPANY.salesPhone}
            </a>
            <a
              href={COMPANY.salesWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
