import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  MessageCircle,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { PRODUCT_ARTICLES, type ProductArticle } from '../data/articles';
import {
  buildWhatsAppUrl,
  COUNTRY_LABELS,
  DIVISIONS,
  formatWeight,
} from '../data/content';
import type { DivisionId, Lang, ProductItem } from '../types/catalog';
import { CatalogImage } from './CatalogImage';

interface ProductArticlesPageProps {
  products: ProductItem[];
  lang: Lang;
  quoteIds: Set<number>;
  selectedArticleNo: number | null;
  onSelectArticle: (productNo: number | null) => void;
  onBackHome: () => void;
  onAddToQuote: (productId: number) => void;
  onOpenProductDetail: (product: ProductItem) => void;
}

export function ProductArticlesPage({
  products,
  lang,
  quoteIds,
  selectedArticleNo,
  onSelectArticle,
  onBackHome,
  onAddToQuote,
  onOpenProductDetail,
}: ProductArticlesPageProps) {
  const [query, setQuery] = useState('');
  const [division, setDivision] = useState<DivisionId>('all');

  const productMap = useMemo(
    () => new Map(products.map((p) => [p.no, p])),
    [products]
  );

  const enrichedArticles = useMemo(
    () =>
      PRODUCT_ARTICLES.map((article) => ({
        article,
        product: productMap.get(article.productNo) ?? null,
      })),
    [productMap]
  );

  const availableDivisions = useMemo(() => {
    const present = new Set<DivisionId>();
    for (const row of enrichedArticles) {
      if (row.product) present.add(row.product.division);
    }
    return DIVISIONS.filter((d) => d.id === 'all' || present.has(d.id));
  }, [enrichedArticles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrichedArticles.filter(({ article, product }) => {
      if (division !== 'all' && product?.division !== division) return false;
      if (!q) return true;
      const haystack = [
        article.headline[lang],
        article.lead[lang],
        product?.sku ?? '',
        product?.nama ?? '',
        article.functions.map((f) => f[lang]).join(' '),
        article.advantages.map((a) => `${a.title[lang]} ${a.desc[lang]}`).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [enrichedArticles, division, query, lang]);

  const activeIndex = selectedArticleNo
    ? enrichedArticles.findIndex((item) => item.article.productNo === selectedArticleNo)
    : -1;

  if (activeIndex >= 0) {
    const { article, product } = enrichedArticles[activeIndex];
    const prevEntry = activeIndex > 0 ? enrichedArticles[activeIndex - 1] : null;
    const nextEntry =
      activeIndex < enrichedArticles.length - 1 ? enrichedArticles[activeIndex + 1] : null;

    return (
      <ArticleReaderView
        article={article}
        product={product}
        lang={lang}
        inQuote={product ? quoteIds.has(product.no) : false}
        prevArticle={prevEntry?.article ?? null}
        nextArticle={nextEntry?.article ?? null}
        onBackToList={() => onSelectArticle(null)}
        onBackHome={onBackHome}
        onSelectArticle={onSelectArticle}
        onAddToQuote={onAddToQuote}
        onOpenProductDetail={onOpenProductDetail}
      />
    );
  }

  return (
    <section className="min-h-[70vh] bg-[#F8FAFC] py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#1D4ED8] cursor-pointer sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</span>
        </button>

        <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {lang === 'id' ? 'Artikel & Panduan Produk' : 'Product Articles & Guides'}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              {lang === 'id'
                ? 'Ulasan fungsi & keunggulan produk katalog'
                : 'Technical overview, functions & key advantages'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {lang === 'id'
                ? `Memuat ${PRODUCT_ARTICLES.length} artikel produk berurutan dari katalog #001 hingga #${String(PRODUCT_ARTICLES.length).padStart(3, '0')} untuk membantu Anda memahami fungsi, keunggulan utama, serta kesesuaian aplikasi di laboratorium atau proyek Anda.`
                : `Covers the first ${PRODUCT_ARTICLES.length} catalog products (#001 through #${String(PRODUCT_ARTICLES.length).padStart(3, '0')}), outlining primary functions, key advantages, and recommended applications.`}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <BookOpen className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <span className="font-mono font-medium text-slate-900 tabular-nums">
              {filtered.length}/{PRODUCT_ARTICLES.length}
            </span>
            <span>{lang === 'id' ? 'artikel tersedia' : 'articles shown'}</span>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label={lang === 'id' ? 'Filter divisi artikel' : 'Filter articles by division'}
          >
            {availableDivisions.map((d) => {
              const active = division === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDivision(d.id)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center rounded-md border px-3.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {d.label[lang]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'id' ? 'Cari artikel, SKU, atau fungsi...' : 'Search article, SKU, or function...'
              }
              className="h-11 w-full rounded-md border border-slate-300 bg-white pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none sm:h-10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'id' ? 'Hapus pencarian' : 'Clear search'}
                className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-lg border border-slate-200 bg-white px-6 py-12 text-center">
            <p className="font-display text-base font-semibold text-slate-900">
              {lang === 'id' ? 'Artikel tidak ditemukan' : 'No matching articles'}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {lang === 'id'
                ? 'Coba ubah kata kunci atau pilih semua divisi.'
                : 'Try adjusting your search term or selecting all divisions.'}
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {filtered.map(({ article, product }) => {
              const divLabel = product
                ? DIVISIONS.find((d) => d.id === product.division)?.label[lang] ?? product.division
                : '';

              return (
                <article
                  key={article.productNo}
                  className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.productNo)}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-white p-4 text-left cursor-pointer"
                  >
                    {product ? (
                      <CatalogImage
                        product={product}
                        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-slate-50 text-xs text-slate-400">
                        #{String(article.productNo).padStart(3, '0')}
                      </div>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="font-mono font-medium text-slate-700 tabular-nums">
                        #{String(article.productNo).padStart(3, '0')}
                        {product ? ` · ${product.sku}` : ''}
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span>
                          {article.readTimeMinutes} {lang === 'id' ? 'mnt' : 'min'}
                        </span>
                      </span>
                    </div>

                    {divLabel && (
                      <p className="mt-2 text-[11px] font-medium text-[#1D4ED8]">{divLabel}</p>
                    )}

                    <h2 className="mt-1 font-display text-base font-semibold leading-snug text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article.productNo)}
                        className="text-left cursor-pointer"
                      >
                        {article.headline[lang]}
                      </button>
                    </h2>

                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {article.lead[lang]}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article.productNo)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
                      >
                        <span>{lang === 'id' ? 'Baca Artikel' : 'Read Article'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {product && (
                        <button
                          type="button"
                          onClick={() => onAddToQuote(product.no)}
                          className={`inline-flex min-h-[36px] items-center gap-1 rounded px-2.5 font-medium transition-colors cursor-pointer ${
                            quoteIds.has(product.no)
                              ? 'text-emerald-700 hover:bg-emerald-50'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          {quoteIds.has(product.no) ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{lang === 'id' ? 'Di Daftar' : 'Added'}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{lang === 'id' ? 'Penawaran' : 'Quote'}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

interface ArticleReaderViewProps {
  article: ProductArticle;
  product: ProductItem | null;
  lang: Lang;
  inQuote: boolean;
  prevArticle: ProductArticle | null;
  nextArticle: ProductArticle | null;
  onBackToList: () => void;
  onBackHome: () => void;
  onSelectArticle: (productNo: number) => void;
  onAddToQuote: (productId: number) => void;
  onOpenProductDetail: (product: ProductItem) => void;
}

function ArticleReaderView({
  article,
  product,
  lang,
  inQuote,
  prevArticle,
  nextArticle,
  onBackToList,
  onBackHome,
  onSelectArticle,
  onAddToQuote,
  onOpenProductDetail,
}: ArticleReaderViewProps) {
  const divisionLabel = product
    ? DIVISIONS.find((d) => d.id === product.division)?.label[lang] ?? product.division
    : '';
  const countryName = product ? COUNTRY_LABELS[product.negara] ?? product.negara : '';
  const waHref = product
    ? buildWhatsAppUrl(
        `Halo Multibina, saya baru membaca artikel produk [${product.sku}] ${product.nama} dan ingin berkonsultasi mengenai spesifikasi & penawaran.`
      )
    : buildWhatsAppUrl(
        `Halo Multibina, saya ingin berkonsultasi mengenai produk #${article.productNo}.`
      );

  return (
    <article className="bg-white py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
        >
          <button
            type="button"
            onClick={onBackHome}
            className="hover:text-[#1D4ED8] cursor-pointer"
          >
            {lang === 'id' ? 'Beranda' : 'Home'}
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={onBackToList}
            className="hover:text-[#1D4ED8] cursor-pointer"
          >
            {lang === 'id' ? 'Artikel Produk' : 'Product Articles'}
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-mono font-medium text-slate-800 tabular-nums">
            #{String(article.productNo).padStart(3, '0')}
          </span>
        </nav>

        <button
          type="button"
          onClick={onBackToList}
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#1D4ED8] cursor-pointer sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'id' ? 'Kembali ke Daftar Artikel' : 'Back to All Articles'}</span>
        </button>

        {/* Article Header */}
        <div className="mt-4 grid grid-cols-1 gap-8 border-b border-slate-200 pb-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-[#1D4ED8]">{divisionLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-700 tabular-nums">
                #{String(article.productNo).padStart(3, '0')}
                {product ? ` / ${product.sku}` : ''}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {article.readTimeMinutes} {lang === 'id' ? 'mnt baca' : 'min read'}
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl text-balance">
              {article.headline[lang]}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {article.lead[lang]}
            </p>

            {product && (
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>
                  {lang === 'id' ? 'Asal:' : 'Origin:'}{' '}
                  <strong className="font-medium text-slate-800">{countryName}</strong>
                </span>
                <span>
                  {lang === 'id' ? 'Berat:' : 'Weight:'}{' '}
                  <strong className="font-mono font-medium text-slate-800 tabular-nums">
                    {formatWeight(product.berat)}
                  </strong>
                </span>
                <span>
                  {lang === 'id' ? 'Klasifikasi:' : 'Class:'}{' '}
                  <strong className="font-medium text-slate-800">
                    {product.klasifikasi === 'LOCAL'
                      ? lang === 'id'
                        ? 'Lokal'
                        : 'Local'
                      : lang === 'id'
                        ? 'Impor'
                        : 'Import'}
                  </strong>
                </span>
              </div>
            )}

            {/* Highlights Strip */}
            <div className="mt-6 grid grid-cols-3 gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
              {article.highlights.map((h) => (
                <div key={h.label.en}>
                  <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums sm:text-base">
                    {h.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{h.label[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-white p-5">
              {product ? (
                <CatalogImage product={product} className="h-full w-full object-contain" />
              ) : null}
            </div>
            {product && (
              <p className="mt-2.5 text-center font-mono text-[11px] text-slate-500">
                {product.nama}
              </p>
            )}
          </div>
        </div>

        {/* Body Content */}
        <div className="mt-8 space-y-10 sm:mt-10">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900">
              {lang === 'id' ? 'Penjelasan Produk' : 'Product Overview'}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {article.overview.map((p, i) => (
                <p key={i}>{p[lang]}</p>
              ))}
            </div>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {lang === 'id' ? 'Fungsi & Kegunaan' : 'Primary Functions & Uses'}
            </h2>
            <ol className="mt-4 space-y-3">
              {article.functions.map((fn, idx) => (
                <li
                  key={fn.en}
                  className="flex gap-3.5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700"
                >
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{fn[lang]}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {lang === 'id' ? 'Keunggulan Utama' : 'Key Advantages'}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {article.advantages.map((adv) => (
                <div
                  key={adv.title.en}
                  className="rounded-lg border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-semibold text-slate-900">
                        {adv.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {adv.desc[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {lang === 'id' ? 'Rekomendasi Aplikasi & Sektor' : 'Recommended Applications'}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
              {article.applications.map((app) => (
                <li key={app.en} className="flex items-baseline gap-2.5">
                  <span className="text-[#1D4ED8]" aria-hidden="true">–</span>
                  <span>{app[lang]}</span>
                </li>
              ))}
            </ul>
          </section>

          {product?.spec && (
            <section className="border-t border-slate-200 pt-8">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {lang === 'id' ? 'Ringkasan Spesifikasi Teknis' : 'Technical Specification Summary'}
              </h2>
              <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-slate-700 whitespace-pre-line sm:p-5 sm:text-[13px]">
                {product.spec}
              </div>
            </section>
          )}

          {/* Product CTA Box */}
          <div className="rounded-lg border border-slate-200 bg-[#0F172A] p-6 text-slate-100 sm:p-8">
            <p className="text-xs font-medium text-blue-400">
              {lang === 'id' ? 'Konsultasi & Pengadaan' : 'Procurement & Technical Support'}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-white">
              {lang === 'id'
                ? 'Tertarik dengan produk ini untuk laboratorium Anda?'
                : 'Interested in this instrument for your laboratory?'}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              {lang === 'id'
                ? 'Tambahkan ke daftar penawaran (RFQ) atau hubungi tim sales engineering kami melalui WhatsApp untuk mendapatkan informasi ketersediaan dan brosur resmi.'
                : 'Add it to your quote list (RFQ) or reach out on WhatsApp for availability, formal quotations, and official technical brochures.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {product && (
                <button
                  type="button"
                  onClick={() => onAddToQuote(product.no)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer whitespace-nowrap"
                >
                  {inQuote ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'id' ? 'Sudah di Daftar Penawaran' : 'In Quote List'}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'id' ? 'Tambah ke Penawaran' : 'Add to Quote'}</span>
                    </>
                  )}
                </button>
              )}

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-600 bg-slate-800/80 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'id' ? 'Tanya via WhatsApp' : 'Ask on WhatsApp'}</span>
              </a>

              {product && (
                <button
                  type="button"
                  onClick={() => onOpenProductDetail(product)}
                  className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-blue-300 underline underline-offset-4 hover:text-white cursor-pointer whitespace-nowrap"
                >
                  {lang === 'id' ? 'Lihat Kartu Produk' : 'Open Product Card'}
                </button>
              )}
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label={lang === 'id' ? 'Navigasi artikel' : 'Article pagination'}
            className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2"
          >
            {prevArticle ? (
              <button
                type="button"
                onClick={() => onSelectArticle(prevArticle.productNo)}
                className="flex flex-col items-start rounded-lg border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-300 hover:bg-[#F8FAFC] cursor-pointer"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'id' ? 'Artikel Sebelumnya' : 'Previous Article'}</span>
                </span>
                <span className="mt-1.5 font-display text-sm font-semibold text-slate-900 line-clamp-2">
                  #{String(prevArticle.productNo).padStart(3, '0')} · {prevArticle.headline[lang]}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextArticle && (
              <button
                type="button"
                onClick={() => onSelectArticle(nextArticle.productNo)}
                className="flex flex-col items-end rounded-lg border border-slate-200 bg-white p-4 text-right transition-colors hover:border-slate-300 hover:bg-[#F8FAFC] cursor-pointer"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <span>{lang === 'id' ? 'Artikel Berikutnya' : 'Next Article'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 font-display text-sm font-semibold text-slate-900 line-clamp-2">
                  #{String(nextArticle.productNo).padStart(3, '0')} · {nextArticle.headline[lang]}
                </span>
              </button>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
