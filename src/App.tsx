import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CLIENT_SEGMENTS,
  COMPANY_INFO,
  HERO_IMAGE,
  PRINCIPAL_COUNTRIES,
  SERVICES,
  STATS,
} from './data/content';
import type { InquiryRecord, Lang, ProductItem, QuoteItem } from './types/catalog';
import { CompareModal } from './components/CompareModal';
import { ContactSection } from './components/ContactSection';
import { Header } from './components/Header';
import { LifecycleWorkflow } from './components/LifecycleWorkflow';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteDrawer } from './components/QuoteDrawer';

const QUOTE_STORAGE_KEY = 'multibina_quote_items_v2';
const INQUIRY_STORAGE_KEY = 'multibina_inquiries_v1';
const LANG_STORAGE_KEY = 'multibina_lang_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'id';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'id';
  });

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() =>
    typeof window === 'undefined' ? [] : loadJson<QuoteItem[]>(QUOTE_STORAGE_KEY, [])
  );

  const [recentInquiries, setRecentInquiries] = useState<InquiryRecord[]>(() =>
    typeof window === 'undefined' ? [] : loadJson<InquiryRecord[]>(INQUIRY_STORAGE_KEY, [])
  );

  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [prefillTopic, setPrefillTopic] = useState<string>('quotation');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const fetchCatalog = useCallback(async () => {
    setCatalogLoading(true);
    setCatalogError(null);
    try {
      const res = await fetch('/data/catalog.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as ProductItem[];
      setProducts(data);
    } catch (err) {
      setCatalogError(err instanceof Error ? err.message : 'Unable to fetch catalog');
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCatalog();
  }, [fetchCatalog]);

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteItems));
  }, [quoteItems]);

  useEffect(() => {
    window.localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(recentInquiries));
  }, [recentInquiries]);

  const quoteIds = useMemo(() => new Set(quoteItems.map((i) => i.productId)), [quoteItems]);
  const totalQuoteCount = useMemo(
    () => quoteItems.reduce((sum, item) => sum + item.quantity, 0),
    [quoteItems]
  );

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => products.find((p) => p.no === id))
        .filter((p): p is ProductItem => Boolean(p)),
    [compareIds, products]
  );

  const handleAddToQuote = (productId: number, quantity = 1) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: quantity > 1 ? quantity : item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const handleUpdateQuoteQty = (productId: number, qty: number) => {
    if (qty <= 0) {
      setQuoteItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setQuoteItems((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveFromQuote = (productId: number) => {
    setQuoteItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleToggleCompare = (productId: number) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) return prev;
      return [...prev, productId];
    });
  };

  const jumpToContact = (topicId: string) => {
    setPrefillTopic(topicId);
    setQuoteOpen(false);
    const el = document.getElementById('kontak');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySaved = (record: InquiryRecord) => {
    setRecentInquiries((prev) => [record, ...prev].slice(0, 10));
    if (record.itemsCount > 0) {
      setQuoteItems([]);
    }
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#F8FAFC] pb-16 text-[#0F172A] lg:pb-0">
      <Header
        lang={lang}
        quoteCount={totalQuoteCount}
        onOpenQuote={() => setQuoteOpen(true)}
      />

      <main>
        {/* Hero Section */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-medium text-slate-500">
                      {lang === 'id'
                        ? `Didirikan ${COMPANY_INFO.founded} · Tangerang Selatan, Indonesia`
                        : `Established ${COMPANY_INFO.founded} · South Tangerang, Indonesia`}
                    </p>
                    <div
                      className="inline-flex rounded-md border border-slate-200 bg-[#F8FAFC] p-0.5 text-xs"
                      role="group"
                      aria-label="Language"
                    >
                      <button
                        type="button"
                        onClick={() => setLang('id')}
                        className={`min-h-[32px] min-w-[36px] rounded-[4px] px-2.5 py-1 font-medium transition-colors cursor-pointer sm:min-h-[28px] sm:py-0.5 ${
                          lang === 'id'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        ID
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`min-h-[32px] min-w-[36px] rounded-[4px] px-2.5 py-1 font-medium transition-colors cursor-pointer sm:min-h-[28px] sm:py-0.5 ${
                          lang === 'en'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        EN
                      </button>
                    </div>
                  </div>

                  <h1 className="mt-5 font-display text-[clamp(1.85rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-slate-900 text-balance sm:mt-6">
                    {lang === 'id'
                      ? 'Instrumen presisi untuk laboratorium, teknik sipil, dan industri.'
                      : 'Precision instruments for laboratories, civil engineering, and industry.'}
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base">
                    {lang === 'id'
                      ? 'PT. Multibina Teknika Utama memasok 660 produk peralatan pengujian material, geoteknik, ilmiah, lingkungan, serta perangkat didactic/trainer lokal dan impor dengan dukungan kalibrasi, rekondisi, dan retrofit.'
                      : 'PT. Multibina Teknika Utama supplies 660 local and imported testing, geotechnical, scientific, environmental, and didactic trainer instruments backed by calibration, reconditioning, and retrofit services.'}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
                    <a
                      href="#katalog"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap sm:flex-none"
                    >
                      <span>{lang === 'id' ? 'Jelajahi 660 Produk' : 'Explore 660 Products'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => jumpToContact('quotation')}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 cursor-pointer whitespace-nowrap sm:border-transparent sm:px-3 sm:underline sm:underline-offset-4 sm:decoration-slate-300 sm:hover:decoration-slate-900"
                    >
                      {lang === 'id' ? 'Ajukan Penawaran' : 'Request a Quote'}
                    </button>
                  </div>
                </div>

                <div className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-500">
                  {lang === 'id'
                    ? 'Teknik Sipil & Geologi · Didactic & Trainer · Ilmiah & Lab · Lingkungan & Survei · Industri'
                    : 'Civil & Geology · Didactic & Trainers · Scientific & Lab · Environment & Survey · Industrial'}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[220px] overflow-hidden rounded-lg border border-slate-200 bg-[#F1F5F9] sm:min-h-[280px]">
                  {heroImgFailed ? (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                      <p className="font-display text-lg font-semibold text-slate-700">
                        {COMPANY_INFO.legalName}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={HERO_IMAGE}
                      alt={
                        lang === 'id'
                          ? 'Laboratorium pengujian material dan teknik sipil modern'
                          : 'Modern civil engineering and materials testing laboratory'
                      }
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Proof Strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 bg-[#eeeeee] pt-8 pb-8 text-center md:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label.en}>
                  <p className="font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.label[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live 660-Product Interactive Catalog */}
        <ProductCatalog
          products={products}
          loading={catalogLoading}
          loadError={catalogError}
          onRetry={fetchCatalog}
          lang={lang}
          quoteIds={quoteIds}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onOpenCompare={() => setCompareOpen(true)}
          onClearCompare={() => setCompareIds([])}
          onSelectProduct={setSelectedProduct}
          onAddToQuote={(id) => handleAddToQuote(id, 1)}
        />

        {/* Services & Lifecycle Support */}
        <section id="layanan" className="bg-[#0F172A] py-14 text-slate-100 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-wide text-blue-400">
                  {lang === 'id' ? 'Layanan Teknis & Purna Jual' : 'Technical & Lifecycle Services'}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                  {lang === 'id'
                    ? 'Menjaga akurasi instrumen sepanjang siklus operasional'
                    : 'Maintaining instrument accuracy across the full service life'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => jumpToContact('calibration')}
                className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-slate-700 bg-slate-800/70 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 cursor-pointer whitespace-nowrap lg:self-end"
              >
                <span>{lang === 'id' ? 'Jadwalkan Layanan Teknis' : 'Schedule Technical Service'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-700/80 bg-slate-800/50 p-6 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800/80 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-white">
                        <span className="mr-2 font-mono text-sm font-medium text-blue-400 tabular-nums">
                          {service.index}
                        </span>
                        {service.title[lang]}
                      </h3>
                      <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap tabular-nums">
                        {service.turnaround[lang]}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {service.summary[lang]}
                    </p>
                    <ul className="mt-5 space-y-2 text-xs text-slate-300/90">
                      {service.deliverables.map((d) => (
                        <li key={d.en} className="flex gap-2">
                          <span className="text-blue-400" aria-hidden="true">–</span>
                          <span>{d[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-slate-700/70 pt-4">
                    <button
                      type="button"
                      onClick={() => jumpToContact(service.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>
                        {lang === 'id'
                          ? `Ajukan ${service.title.id}`
                          : `Request ${service.title.en}`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <LifecycleWorkflow lang={lang} />
          </div>
        </section>

        {/* Company Profile & Sourcing Countries */}
        <section id="profil" className="bg-white py-14 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
                  {lang === 'id' ? 'Profil Perusahaan' : 'Company Profile'}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
                  {lang === 'id'
                    ? 'Mitra teknis laboratorium & konstruksi sejak 1997'
                    : 'Technical laboratory & construction partner since 1997'}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {lang === 'id'
                    ? 'PT. Multibina Teknika Utama berperan sebagai agen dan distributor peralatan uji teknik sipil, geologi, ilmiah, pemantauan lingkungan, industri, serta alat peraga pendidikan. Seluruh unit dipilih untuk ketahanan jangka panjang dan kepatuhan standar pengujian internasional.'
                    : 'PT. Multibina Teknika Utama operates as an authorized agent and distributor of civil engineering, geological, scientific, environmental monitoring, industrial, and didactic equipment selected for durability and international standard compliance.'}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {lang === 'id'
                    ? `Data e-katalog ini disinkronkan dari ${COMPANY_INFO.ecatalogSource}. Untuk dokumen spesifikasi privat prinsipal, kami juga mengelola portal ${COMPANY_INFO.catalogPortal}.`
                    : `Catalog inventory is synchronized from ${COMPANY_INFO.ecatalogSource}. Private principal datasheets are also accessible through ${COMPANY_INFO.catalogPortal}.`}
                </p>
              </div>

              <div className="lg:col-span-7">
                <h3 className="text-xs font-semibold tracking-wide text-slate-900">
                  {lang === 'id'
                    ? 'Sumber Produk & Negara Asal E-Katalog'
                    : 'Catalog Sourcing & Origin Breakdown'}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2">
                  {PRINCIPAL_COUNTRIES.map((item) => (
                    <div key={item.country.en} className="bg-white p-5">
                      <p className="font-display text-base font-semibold text-slate-900">
                        {item.country[lang]}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">{item.focus[lang]}</p>
                      <p className="mt-2 font-mono text-[11px] text-slate-500">{item.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-16 border-t border-slate-200 pt-12">
              <h3 className="text-xs font-semibold tracking-wide text-slate-900">
                {lang === 'id' ? 'Segmen Pengguna & Institusi' : 'Sectors We Serve'}
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {CLIENT_SEGMENTS.map((seg, idx) => (
                  <div key={seg.title.en}>
                    <p className="font-mono text-xs text-slate-400 tabular-nums">0{idx + 1}.</p>
                    <h4 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                      {seg.title[lang]}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {seg.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactSection
          lang={lang}
          products={products}
          quoteItems={quoteItems}
          prefillTopic={prefillTopic}
          onInquirySaved={handleInquirySaved}
          recentInquiries={recentInquiries}
        />
      </main>

      <footer className="border-t border-slate-800 bg-[#0F172A] py-12 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <div className="inline-flex bg-transparent">
                <img
                  src="/assets/aistudio/Logo_Multibina_vertical_9b58ca05.png"
                  alt={COMPANY_INFO.legalName}
                  className="h-20 w-auto object-contain sm:h-24"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-300">{COMPANY_INFO.legalName}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{COMPANY_INFO.address}</p>
            </div>

            <div className="hidden flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-slate-300 lg:flex">
              <a href="#katalog" className="hover:text-white transition-colors">
                {lang === 'id' ? 'Katalog Produk' : 'Product Catalog'}
              </a>
              <a href="#layanan" className="hover:text-white transition-colors">
                {lang === 'id' ? 'Layanan Teknis' : 'Services'}
              </a>
              <a href="#profil" className="hover:text-white transition-colors">
                {lang === 'id' ? 'Profil Perusahaan' : 'Company Profile'}
              </a>
              <a href="#kontak" className="hover:text-white transition-colors">
                {lang === 'id' ? 'Kontak' : 'Contact'}
              </a>
            </div>

            <div className="hidden text-xs text-slate-400 lg:block">
              <p className="font-mono tabular-nums">{COMPANY_INFO.phones[0]}</p>
              <p className="mt-1">{COMPANY_INFO.emails[0]}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {COMPANY_INFO.legalName}.</p>
            <p>
              {COMPANY_INFO.website} · {COMPANY_INFO.catalogPortal}
            </p>
          </div>
        </div>
      </footer>

      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        inQuote={selectedProduct ? quoteIds.has(selectedProduct.no) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToQuote={(id, qty) => {
          handleAddToQuote(id, qty);
          setSelectedProduct(null);
          setQuoteOpen(true);
        }}
      />

      <CompareModal
        open={compareOpen}
        products={comparedProducts}
        lang={lang}
        onClose={() => setCompareOpen(false)}
        onRemove={handleToggleCompare}
        onAddToQuote={(id) => {
          handleAddToQuote(id, 1);
          setCompareOpen(false);
          setQuoteOpen(true);
        }}
      />

      <QuoteDrawer
        open={quoteOpen}
        products={products}
        items={quoteItems}
        lang={lang}
        onClose={() => setQuoteOpen(false)}
        onUpdateQty={handleUpdateQuoteQty}
        onRemove={handleRemoveFromQuote}
        onClearAll={() => setQuoteItems([])}
        onProceedToInquiry={() => jumpToContact('quotation')}
      />

      <MobileBottomNav
        lang={lang}
        quoteCount={totalQuoteCount}
        onOpenQuote={() => setQuoteOpen(true)}
      />
    </div>
  );
}
