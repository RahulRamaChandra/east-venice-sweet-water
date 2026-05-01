import { useEffect, useState } from 'react';
import {
  Droplets,
  Building2,
  Wrench,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  MessageCircle,
  Clock,
  Shield,
  Truck,
  Sparkles,
  ChevronDown,
  ArrowRight,
  Star,
} from 'lucide-react';
import logo from './assets/logo.png';

// --- Easy-to-edit business details (update these once) ---
const BUSINESS_NAME = 'East Venice Sweet Water';
const DISPLAY_PHONE = '+973 36616810';
const PHONE_TEL = '+97336616810'; // Use full international format, no spaces
const WHATSAPP_NUMBER = '97336616810'; // No + sign for wa.me links
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi East Venice Sweet Water, I'd like to enquire about water tanker delivery."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
const EMAIL = 'eastvenice07@gmail.com';

// --- Formspree endpoint ---
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqezopwn';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How It Works' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

const STATS = [
  { value: '24/7', label: 'Round-the-clock service' },
  { value: '100%', label: 'Sweet, tested water' },
  { value: 'Same-Day', label: 'Delivery available' },
  { value: 'Bahrain-Wide', label: 'Coverage across the Kingdom' },
];

const PROCESS_STEPS = [
  {
    icon: MessageCircle,
    title: 'Request',
    description: 'Reach out via call, WhatsApp, or our online form with your needs and location.',
  },
  {
    icon: CheckCircle2,
    title: 'Confirm',
    description: 'We confirm volume, timing, and access details so delivery goes smoothly.',
  },
  {
    icon: Truck,
    title: 'Deliver',
    description: 'A clean tanker arrives on schedule and delivers exactly what you ordered.',
  },
  {
    icon: Sparkles,
    title: 'Done',
    description: 'You inspect the work, settle the invoice, and enjoy reliable sweet water.',
  },
];

const FAQS = [
  {
    q: 'Which areas in Bahrain do you serve?',
    a: 'We deliver across the Kingdom of Bahrain — including Manama, Muharraq, Riffa, Isa Town, Hamad Town, Sitra, and surrounding areas. If you are unsure, just call or WhatsApp us with your location.',
  },
  {
    q: 'How quickly can you deliver water?',
    a: 'Same-day delivery is available for most locations. For pool fills and large orders, we recommend booking a day in advance so we can match the right tanker to the job.',
  },
  {
    q: 'Is the water safe and clean?',
    a: 'Yes. We supply sweet (potable-grade) water transported in well-maintained, dedicated tankers. Our tankers are cleaned regularly to ensure the water arrives as clean as it left.',
  },
  {
    q: 'Can I schedule recurring deliveries?',
    a: 'Absolutely. We work with hotels, residential compounds, and construction sites on regular supply contracts with flexible scheduling. Contact us for a tailored plan.',
  },
  {
    q: 'What sizes of tankers do you operate?',
    a: 'We operate tankers of multiple capacities to suit residential pools, hotel needs, and large construction sites. Tell us the volume you need and we will recommend the right option.',
  },
  {
    q: 'How do I get a quote?',
    a: 'The fastest way is to WhatsApp us with your location and the volume of water you need. You can also fill out the contact form on this page and we will get back to you promptly.',
  },
];

function App() {
  // --- Contact form state ---
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    company: '',
    service_type: 'Swimming Pool Filling',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const payload = {
        ...formData,
        _subject: `New Website Inquiry — ${BUSINESS_NAME}`,
      };

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSubmitStatus('success');
        setFormData({
          full_name: '',
          email: '',
          phone: '',
          company: '',
          service_type: 'Swimming Pool Filling',
          message: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('Formspree submit error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* ============== HEADER ============== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-white/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center gap-4">
          <a
            href="#"
            className="flex items-center gap-3"
            aria-label={`${BUSINESS_NAME} home`}
          >
            <img
              src={logo}
              alt={`${BUSINESS_NAME} logo`}
              className="h-14 sm:h-16 md:h-20 w-auto object-contain"
              loading="eager"
            />
            <div className="leading-tight">
              <p className="font-extrabold text-base sm:text-lg md:text-xl bg-gradient-to-r from-brand-600 via-blue-600 to-emerald-500 bg-clip-text text-transparent tracking-tight whitespace-nowrap">
                East Venice
              </p>
              <p className="text-[11px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                Sweet Water
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-brand-600 transition relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-brand-600 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-600 transition"
            >
              <Phone className="w-4 h-4" />
              {DISPLAY_PHONE}
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 bg-brand-600 text-white px-5 py-2.5 rounded-full hover:bg-brand-700 transition font-semibold text-sm shadow-soft"
            >
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl p-6 flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <img src={logo} alt="" className="h-12 w-auto object-contain" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 text-lg font-medium text-slate-800 hover:bg-brand-50 hover:text-brand-700 rounded-lg transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto space-y-3 pt-6 border-t border-slate-200">
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-3 px-4 py-3 text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                <Phone className="w-5 h-5 text-brand-600" />
                <span className="font-semibold">{DISPLAY_PHONE}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-emerald-600 transition"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-brand-700 transition"
              >
                Get Free Quote
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ============== HERO ============== */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-water-mesh">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-50/40 to-white pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                <Sparkles className="w-4 h-4" />
                Bahrain's Trusted Sweet Water Supplier
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.1] tracking-tight">
                Premium Sweet Water,{' '}
                <span className="bg-gradient-to-r from-brand-500 via-blue-500 to-emerald-500 bg-clip-text text-transparent">
                  Delivered When You Need It
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
                Reliable tanker water delivery for swimming pools, hotels, and construction sites
                across Bahrain. Clean, fast, and professional — every single time.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 mb-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-brand-600 text-white px-7 py-4 rounded-full hover:bg-brand-700 transition font-semibold shadow-soft"
                >
                  Request Service
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-500 text-white px-7 py-4 rounded-full hover:bg-emerald-600 transition font-semibold shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2 bg-white text-slate-800 px-7 py-4 rounded-full hover:bg-slate-50 transition font-semibold border border-slate-200 shadow-sm"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Same-day delivery
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  No hidden fees
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Bahrain-wide coverage
                </div>
              </div>
            </div>

            {/* Hero card */}
            <div className="relative">
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-brand-200/40 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-emerald-200/40 rounded-full blur-3xl" />
              <div className="relative bg-gradient-to-br from-brand-500 via-blue-500 to-emerald-500 rounded-3xl p-1 shadow-2xl">
                <div className="bg-white rounded-[22px] p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-brand-100 w-12 h-12 rounded-xl flex items-center justify-center">
                      <Droplets className="w-6 h-6 text-brand-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider">
                        Why Customers Choose Us
                      </p>
                      <h3 className="text-lg font-bold text-slate-900">Service Highlights</h3>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {[
                      { icon: Shield, text: 'Clean, tested sweet water' },
                      { icon: Clock, text: '24/7 availability' },
                      { icon: Truck, text: 'Modern, well-maintained tankers' },
                      { icon: Star, text: 'Competitive, transparent pricing' },
                    ].map(({ icon: Icon, text }) => (
                      <li key={text} className="flex items-center gap-3">
                        <div className="bg-emerald-50 w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-emerald-600" />
                        </div>
                        <span className="text-slate-700 font-medium">{text}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-800 transition font-semibold"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Get a quick quote on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== STATS STRIP ============== */}
      <section className="relative -mt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 rounded-2xl overflow-hidden shadow-soft border border-slate-200">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-white p-6 sm:p-8 text-center">
                <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-brand-600 to-blue-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-slate-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== SERVICES ============== */}
      <section id="services" className="py-20 sm:py-28 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <span className="inline-block text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Comprehensive water solutions for every project
            </h2>
            <p className="text-lg text-slate-600">
              From a single pool fill to ongoing commercial supply — we deliver clean sweet water on
              time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Droplets,
                color: 'from-brand-500 to-blue-500',
                title: 'Swimming Pool Filling',
                description:
                  'Fast, clean fills for residential and commercial pools — the right volume, on schedule.',
                items: ['Residential pools', 'Commercial pools', 'Quick turnaround'],
              },
              {
                icon: Building2,
                color: 'from-blue-500 to-indigo-500',
                title: 'Hotel & Hospitality',
                description:
                  'Dependable supply for hotels and resorts. We respect your operations, schedule, and guests.',
                items: ['Regular supply contracts', 'Emergency service', 'Flexible scheduling'],
              },
              {
                icon: Wrench,
                color: 'from-emerald-500 to-teal-500',
                title: 'Construction Sites',
                description:
                  'Bulk water for mixing, dust control, and site operations. Built for project pace.',
                items: ['Bulk water supply', 'Regular deliveries', 'Site assessments'],
              },
            ].map((svc) => (
              <div
                key={svc.title}
                className="group relative bg-white rounded-2xl p-8 border border-slate-200 hover:border-transparent hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`bg-gradient-to-br ${svc.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <svc.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{svc.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{svc.description}</p>
                <ul className="space-y-2.5">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-center text-slate-700 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-brand-600 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1 text-brand-600 font-semibold text-sm group-hover:gap-2 transition-all"
                >
                  Request this service
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== PROCESS ============== */}
      <section
        id="process"
        className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <span className="inline-block text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Sweet water in four simple steps
            </h2>
            <p className="text-lg text-slate-600">
              We've made ordering water effortless — from your first message to a job well done.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={step.title} className="relative">
                <div className="bg-white rounded-2xl p-6 lg:p-7 border border-slate-200 shadow-sm h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className="bg-gradient-to-br from-brand-500 to-blue-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-md">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-5xl font-extrabold text-slate-100">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                </div>
                {idx < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:flex absolute top-12 -right-3 w-6 items-center justify-center text-brand-300">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== WHY US ============== */}
      <section id="why-us" className="py-20 sm:py-28 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <span className="inline-block text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Your trusted water supply partner
            </h2>
            <p className="text-lg text-slate-600">
              We focus on what matters: clean water, reliable timing, and professional service.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                color: 'bg-brand-600',
                title: 'Quality Assured',
                desc: 'Clean, tested sweet water that meets all standards.',
              },
              {
                icon: Truck,
                color: 'bg-blue-600',
                title: 'Modern Fleet',
                desc: 'Well-maintained tankers for safe, hygienic delivery.',
              },
              {
                icon: Clock,
                color: 'bg-emerald-600',
                title: '24/7 Service',
                desc: 'Available round the clock for urgent water needs.',
              },
              {
                icon: MapPin,
                color: 'bg-indigo-600',
                title: 'Bahrain-Wide',
                desc: 'Serving every governorate across the Kingdom.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-6 rounded-2xl bg-white border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md`}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============== FAQ ============== */}
      <section id="faq" className="py-20 sm:py-28 bg-slate-50 scroll-mt-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-14">
            <span className="inline-block text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Questions, answered
            </h2>
            <p className="text-lg text-slate-600">
              Don't see your question? <a href="#contact" className="text-brand-600 font-semibold hover:underline">Get in touch</a> and we'll be happy to help.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left hover:bg-slate-50 transition"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-slate-900 text-base sm:text-lg">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-600 flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 text-slate-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== CONTACT ============== */}
      <section id="contact" className="py-20 sm:py-28 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <span className="inline-block text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
                Contact Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Get in touch
              </h2>
              <p className="text-lg text-slate-600 mb-10">
                Ready to order? Have a question? Reach out — we typically respond within minutes
                during business hours.
              </p>

              <div className="space-y-5">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-300 hover:shadow-lg transition group"
                >
                  <div className="bg-brand-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-600 transition">
                    <Phone className="w-6 h-6 text-brand-600 group-hover:text-white transition" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 mb-1">Call us</h3>
                    <p className="text-slate-500 text-sm mb-1">Available 24/7 for urgent needs</p>
                    <span className="text-brand-600 font-semibold">{DISPLAY_PHONE}</span>
                  </div>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-lg transition group"
                >
                  <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500 transition">
                    <MessageCircle className="w-6 h-6 text-emerald-600 group-hover:text-white transition" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 mb-1">WhatsApp</h3>
                    <p className="text-slate-500 text-sm mb-1">Fastest way to get a quote</p>
                    <span className="text-emerald-600 font-semibold">Message us instantly</span>
                  </div>
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-300 hover:shadow-lg transition group"
                >
                  <div className="bg-brand-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-600 transition">
                    <Mail className="w-6 h-6 text-brand-600 group-hover:text-white transition" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                    <p className="text-slate-500 text-sm mb-1">Send us your requirements</p>
                    <span className="text-brand-600 font-semibold break-all">{EMAIL}</span>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200">
                  <div className="bg-brand-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-brand-600" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 mb-1">Coverage</h3>
                    <p className="text-slate-600">Serving all of Bahrain — every governorate.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-50 via-white to-emerald-50 p-6 sm:p-8 lg:p-10 rounded-3xl border border-slate-200 shadow-soft">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Request a Quote</h3>
              <p className="text-slate-600 mb-6">
                Fill out the form and we'll get back to you promptly.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-800">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="full_name"
                      type="text"
                      required
                      value={formData.full_name}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-brand-600 focus:ring-2 focus:ring-brand-200 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-800">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-brand-600 focus:ring-2 focus:ring-brand-200 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-brand-600 focus:ring-2 focus:ring-brand-200 outline-none transition"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Company Name <span className="text-slate-500 font-normal">(optional)</span>
                  </label>
                  <input
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-brand-600 focus:ring-2 focus:ring-brand-200 outline-none transition"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Service Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="service_type"
                    required
                    value={formData.service_type}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-brand-600 focus:ring-2 focus:ring-brand-200 outline-none transition"
                  >
                    <option value="Swimming Pool Filling">Swimming Pool Filling</option>
                    <option value="Hotel Supply">Hotel Supply</option>
                    <option value="Construction Site">Construction Site</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Message <span className="text-slate-500 font-normal">(optional)</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your needs — location, volume, timing..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-brand-600 focus:ring-2 focus:ring-brand-200 outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-xl hover:bg-brand-700 transition font-semibold shadow-soft disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Submit Inquiry
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <p className="text-center font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl py-3 px-4">
                    Thank you! Your inquiry has been sent — we'll be in touch shortly.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-center font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl py-3 px-4">
                    Something went wrong. Please try again or WhatsApp us directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ============== FOOTER ============== */}
      <footer className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-300">
        {/* Top gradient accent */}
        <div className="h-1 w-full bg-gradient-to-r from-brand-500 via-blue-500 to-emerald-500" />

        {/* Decorative glow orbs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-brand-500/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-emerald-500/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/3 left-1/2 w-[20rem] h-[20rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          {/* Top: brand block + featured contact card */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-14">
            {/* Brand */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-white rounded-2xl p-3 shadow-xl shadow-brand-500/10 ring-1 ring-white/10">
                  <img
                    src={logo}
                    alt={`${BUSINESS_NAME} logo`}
                    className="h-14 w-auto object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="leading-tight">
                  <p className="font-extrabold text-2xl sm:text-3xl bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent tracking-tight">
                    East Venice
                  </p>
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-slate-400 mt-1">
                    Sweet Water
                  </p>
                </div>
              </div>
              <p className="text-slate-400 max-w-lg leading-relaxed text-base mb-6">
                Bahrain's trusted partner for premium sweet water delivery — clean, reliable, and
                on schedule for pools, hotels, and construction sites across the Kingdom.
              </p>

              {/* Service area chips */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-3">
                  Serving Across Bahrain
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Manama',
                    'Muharraq',
                    'Riffa',
                    'Isa Town',
                    'Hamad Town',
                    'Sitra',
                    'Budaiya',
                    "A'ali",
                  ].map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-300 text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured contact CTA card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-blue-600 to-emerald-600 p-[1px] shadow-2xl shadow-brand-500/20">
                <div className="relative bg-slate-950/90 backdrop-blur-sm rounded-[22px] p-6 sm:p-7">
                  <div className="absolute -top-12 -right-12 w-40 h-40 bg-brand-500/30 rounded-full blur-3xl pointer-events-none" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300 mb-2">
                    Need water now?
                  </p>
                  <h3 className="text-2xl font-extrabold text-white leading-tight mb-4">
                    We're available 24/7 — reach us instantly.
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-3 rounded-xl font-semibold text-sm shadow-lg transition"
                    >
                      <MessageCircle className="w-5 h-5" />
                      WhatsApp Us
                    </a>
                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-5 py-3 rounded-xl font-semibold text-sm shadow-lg transition"
                    >
                      <Phone className="w-5 h-5" />
                      Call Now
                    </a>
                  </div>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="mt-4 flex items-center gap-2 text-sm text-slate-300 hover:text-white transition group"
                  >
                    <Mail className="w-4 h-4 text-brand-300 group-hover:text-brand-200" />
                    <span className="break-all">{EMAIL}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent mb-12" />

          {/* Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-[0.15em] flex items-center gap-2">
                <Droplets className="w-4 h-4 text-brand-400" />
                Services
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  { href: '#services', label: 'Swimming Pool Filling' },
                  { href: '#services', label: 'Hotel Water Supply' },
                  { href: '#services', label: 'Construction Sites' },
                  { href: '#contact', label: 'Custom Contracts' },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex transition"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-[0.15em] flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-brand-400" />
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  { href: '#services', label: 'Services' },
                  { href: '#process', label: 'How It Works' },
                  { href: '#why-us', label: 'Why Choose Us' },
                  { href: '#faq', label: 'FAQ' },
                  { href: '#contact', label: 'Contact' },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex transition"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-[0.15em] flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-400" />
                Contact
              </h4>
              <ul className="space-y-4 text-sm">
                <li>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="flex items-start gap-2.5 text-slate-400 hover:text-white transition group"
                  >
                    <span className="mt-0.5 inline-flex w-7 h-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 group-hover:border-brand-400/50 group-hover:bg-brand-500/10 transition">
                      <Phone className="w-3.5 h-3.5 text-brand-400" />
                    </span>
                    <span className="font-medium">{DISPLAY_PHONE}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-start gap-2.5 text-slate-400 hover:text-white transition group"
                  >
                    <span className="mt-0.5 inline-flex w-7 h-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 group-hover:border-brand-400/50 group-hover:bg-brand-500/10 transition flex-shrink-0">
                      <Mail className="w-3.5 h-3.5 text-brand-400" />
                    </span>
                    <span className="break-all font-medium">{EMAIL}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-slate-400">
                  <span className="mt-0.5 inline-flex w-7 h-7 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                    <MapPin className="w-3.5 h-3.5 text-brand-400" />
                  </span>
                  <span className="font-medium">Kingdom of Bahrain</span>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-[0.15em] flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-400" />
                Hours
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center justify-between gap-3 text-slate-400">
                  <span>Mon – Sun</span>
                  <span className="text-white font-semibold">24 Hours</span>
                </li>
                <li className="flex items-center justify-between gap-3 text-slate-400">
                  <span>Holidays</span>
                  <span className="text-white font-semibold">Open</span>
                </li>
                <li className="mt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                    <span className="relative flex w-2 h-2">
                      <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                    </span>
                    Available now
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row gap-4 items-center justify-between text-sm text-slate-500">
            <p>
              &copy; {new Date().getFullYear()}{' '}
              <span className="font-semibold text-slate-300">{BUSINESS_NAME}</span>. All rights
              reserved.
            </p>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                Proudly serving Bahrain
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 bg-emerald-500 hover:bg-emerald-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition hover:scale-110"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}

export default App;
