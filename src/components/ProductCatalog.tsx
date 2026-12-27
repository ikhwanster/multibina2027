import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { COUNTRY_LABELS, DIVISIONS, formatWeight } from '../data/content';
import type {
  ClassificationFilter,
  DivisionId,
  Lang,
  ProductItem,
} from '../types/catalog';
import { CatalogImage } from './CatalogImage';

interface ProductCatalogProps {
  products: ProductItem[];
  loading: boolean;
  loadError: string | null;
  onRetry: () => void;
  lang: Lang;
  quoteIds: Set<number>;
  compareIds: number[];
  onToggleCompare: (no: number) => void;
  onOpenCompare: () => void;
  onClearCompare: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToQuote: (productId: number) => void;
}

type SortKey = 'default' | 'name' | 'sku' | 'weight-desc';

const PER_PAGE = 24;

export function ProductCatalog({
  products,
  loading,
  loadError,
  onRetry,
  lang,
  quoteIds,
  compareIds,
  onToggleCompare,
  onOpenCompare,
  onClearCompare,
  onSelectProduct,
  onAddToQuote,
}: ProductCatalogProps) {
  const [division, setDivision] = useState<DivisionId>('all');
  const [klasifikasi, setKlasifikasi] = useState<ClassificationFilter>('all');
  const [country, setCountry] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeSecondaryFilterCount =
    (klasifikasi !== 'all' ? 1 : 0) +
    (country !== 'all' ? 1 : 0) +
    (sortBy !== 'default' ? 1 : 0);

  const countryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((p) => {
      counts.set(p.negara, (counts.get(p.negara) ?? 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const divisionCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    products.forEach((p) => {
      counts[p.division] = (counts[p.division] ?? 0) + 1;
    });
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (division !== 'all' && p.division !== division) return false;
      if (klasifikasi !== 'all' && p.klasifikasi !== klasifikasi) return false;
      if (country !== 'all' && p.negara !== country) return false;
      if (!q) return true;
      const haystack = `${p.nama} ${p.sku} ${p.fungsi} ${p.spec} ${p.negara} ${p.standards.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === 'sku') {
      return [...list].sort((a, b) => a.sku.localeCompare(b.sku));
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
    }
    if (sortBy === 'weight-desc') {
      return [...list].sort((a, b) => b.berat - a.berat);
    }
    return list;
  }, [products, division, klasifikasi, country, query, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [division, klasifikasi, country, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredProducts.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const hasActiveFilters =
    division !== 'all' || klasifikasi !== 'all' || country !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setDivision('all');
    setKlasifikasi('all');
    setCountry('all');
    setQuery('');
    setSortBy('default');
    setPage(1);
  };

  const goToPage = (next: number) => {
    setPage(Math.max(1, Math.min(totalPages, next)));
    const el = document.getElementById('katalog');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const divisionLabel = (id: ProductItem['division']) =>
    DIVISIONS.find((d) => d.id === id)?.label[lang] ?? id;

  return (
    <section id="katalog" className="border-t border-slate-200 bg-white py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {lang === 'id' ? 'Katalog Produk Interaktif' : 'Interactive Product Catalog'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl text-balance">
              {lang === 'id'
                ? 'Jelajahi 660 instrumen & perangkat laboratorium resmi'
                : 'Browse 660 laboratory, civil & didactic instruments'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
              {lang === 'id'
                ? 'Data produk, negara asal, berat, serta klasifikasi Lokal/Impor bersumber langsung dari e-katalog Multibina. Hubungi tim kami untuk penawaran harga resmi.'
                : 'Live product data, country of origin, weight, and Local/Import classification sourced from the Multibina e-catalog. Contact our team for formal quotations.'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-end text-xs sm:text-sm text-slate-500 tabular-nums">
            <span className="font-mono font-semibold text-slate-900">
              {filteredProducts.length.toLocaleString('id-ID')}
            </span>
            <span>
              {lang === 'id'
                ? `produk · hal ${safePage}/${totalPages}`
                : `products · page ${safePage}/${totalPages}`}
            </span>
          </div>
        </div>

        {/* Division tabs — smooth horizontal snap scroll on mobile/tablet */}
        <div className="no-scrollbar mt-7 flex items-center gap-1 overflow-x-auto snap-x border-b border-slate-200 pb-px sm:mt-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          {DIVISIONS.map((tab) => {
            const active = division === tab.id;
            const count = divisionCounts[tab.id] ?? 0;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDivision(tab.id)}
                className={`relative -mb-px flex min-h-[44px] snap-start items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-xs sm:text-sm sm:gap-2 sm:px-4 sm:py-3 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#1D4ED8] text-[#1D4ED8]'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <span>{tab.label[lang]}</span>
                <span className="font-mono text-[11px] sm:text-xs text-slate-400 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Filter toolbar — compact row + collapsible panel on mobile/tablet */}
        <div className="mt-5 flex flex-col gap-3 lg:mt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 lg:flex-1 lg:max-w-md">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'id'
                    ? 'Cari nama, SKU, fungsi...'
                    : 'Search name, SKU, function...'
                }
                aria-label={lang === 'id' ? 'Cari produk' : 'Search products'}
                className="h-11 w-full rounded-md border border-slate-200 bg-[#F8FAFC] pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none lg:h-10"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className={`inline-flex h-11 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer lg:hidden ${
                mobileFiltersOpen || activeSecondaryFilterCount > 0
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>
                Filter{activeSecondaryFilterCount > 0 ? ` (${activeSecondaryFilterCount})` : ''}
              </span>
            </button>

            <div className="inline-flex h-11 shrink-0 rounded-md border border-slate-200 bg-[#F1F5F9] p-0.5 lg:hidden">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label={lang === 'id' ? 'Tampilan Grid' : 'Grid View'}
                className={`inline-flex h-full w-10 items-center justify-center rounded-[5px] transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label={lang === 'id' ? 'Tampilan Tabel' : 'Table View'}
                className={`inline-flex h-full w-10 items-center justify-center rounded-[5px] transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className={`${
              mobileFiltersOpen ? 'grid' : 'hidden'
            } grid-cols-1 gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0`}
          >
            {/* Classification segmented control */}
            <div className="grid h-11 grid-cols-3 items-center rounded-md border border-slate-200 bg-[#F1F5F9] p-0.5 text-xs lg:inline-flex lg:h-10">
              {(
                [
                  { id: 'all', label: lang === 'id' ? 'Semua' : 'All' },
                  { id: 'IMPORT', label: lang === 'id' ? 'Impor' : 'Import' },
                  { id: 'LOCAL', label: lang === 'id' ? 'Lokal' : 'Local' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setKlasifikasi(opt.id)}
                  className={`h-full rounded-[5px] px-3 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    klasifikasi === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-label={lang === 'id' ? 'Filter negara asal' : 'Filter origin country'}
              className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none cursor-pointer lg:h-10 lg:w-auto"
            >
              <option value="all">{lang === 'id' ? 'Semua Negara' : 'All Countries'}</option>
              {countryOptions.map(([code, cnt]) => (
                <option key={code} value={code}>
                  {COUNTRY_LABELS[code] ? `${COUNTRY_LABELS[code]} (${code})` : code} · {cnt}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label={lang === 'id' ? 'Urutkan' : 'Sort'}
              className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none cursor-pointer lg:h-10 lg:w-auto"
            >
              <option value="default">{lang === 'id' ? 'Urutan Katalog' : 'Catalog Order'}</option>
              <option value="name">{lang === 'id' ? 'Nama A–Z' : 'Name A–Z'}</option>
              <option value="sku">{lang === 'id' ? 'Kode / SKU' : 'Model / SKU'}</option>
              <option value="weight-desc">{lang === 'id' ? 'Berat Terbesar' : 'Heaviest First'}</option>
            </select>

            <div className="hidden rounded-md border border-slate-200 bg-[#F1F5F9] p-0.5 lg:inline-flex">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label={lang === 'id' ? 'Tampilan Grid' : 'Grid View'}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-[5px] transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label={lang === 'id' ? 'Tampilan Tabel' : 'Table View'}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-[5px] transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Comparison strip */}
        {compareIds.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#1D4ED8]/25 bg-[#EFF6FF] px-4 py-3">
            <div className="flex items-center gap-3 text-sm text-slate-800">
              <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                {compareIds.length}/3
              </span>
              <span>
                {lang === 'id'
                  ? 'produk dipilih untuk perbandingan spesifikasi'
                  : 'products selected for specification comparison'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearCompare}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
              >
                <X className="h-3.5 w-3.5" />
                {lang === 'id' ? 'Hapus Pilihan' : 'Clear'}
              </button>
              <button
                type="button"
                onClick={onOpenCompare}
                disabled={compareIds.length < 2}
                className="inline-flex items-center justify-center rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                {lang === 'id' ? 'Bandingkan Sekarang' : 'Compare Side-by-Side'}
              </button>
            </div>
          </div>
        )}

        {hasActiveFilters && (
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span>
              {lang === 'id'
                ? 'Filter aktif diterapkan pada katalog.'
                : 'Active filters applied to the catalog.'}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              {lang === 'id' ? 'Reset semua filter' : 'Reset all filters'}
            </button>
          </div>
        )}

        {/* Loading / Error / Empty / Data */}
        {loading ? (
          <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-md border border-slate-200 bg-white sm:rounded-lg"
              >
                <div className="aspect-square animate-pulse bg-slate-100 sm:aspect-[4/3]" />
                <div className="space-y-2 p-2 sm:space-y-3 sm:p-5">
                  <div className="h-2.5 w-1/2 animate-pulse rounded bg-slate-100 sm:h-3 sm:w-1/3" />
                  <div className="h-3.5 w-full animate-pulse rounded bg-slate-100 sm:h-5 sm:w-4/5" />
                  <div className="hidden h-4 w-full animate-pulse rounded bg-slate-100 sm:block" />
                </div>
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div className="mt-12 rounded-md border border-rose-200 bg-rose-50 px-6 py-12 text-center">
            <p className="font-display text-base font-semibold text-rose-900">
              {lang === 'id' ? 'Gagal memuat data katalog' : 'Failed to load catalog data'}
            </p>
            <p className="mt-1 text-sm text-rose-700">{loadError}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-5 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
            >
              {lang === 'id' ? 'Coba Lagi' : 'Retry'}
            </button>
          </div>
        ) : pageItems.length === 0 ? (
          <div className="mt-12 rounded-md border border-slate-200 bg-[#F8FAFC] px-6 py-16 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              {lang === 'id' ? 'Tidak ada produk yang cocok' : 'No matching products found'}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              {lang === 'id'
                ? 'Coba ubah kata kunci pencarian atau pilih divisi/negara lain.'
                : 'Try adjusting your search query or switching divisions/origin filters.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
            >
              {lang === 'id' ? 'Tampilkan Semua Produk' : 'Show All Products'}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-4 lg:gap-6">
            {pageItems.map((product) => {
              const inQuote = quoteIds.has(product.no);
              const isCompared = compareIds.includes(product.no);
              const compareDisabled = !isCompared && compareIds.length >= 3;

              return (
                <article
                  key={product.no}
                  className="group flex flex-col overflow-hidden rounded-md border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 sm:rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-square w-full overflow-hidden border-b border-slate-100 bg-white p-1.5 text-left cursor-pointer sm:aspect-[4/3] sm:p-4"
                  >
                    <CatalogImage
                      product={product}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-2 sm:p-4 lg:p-5">
                    <div className="flex items-center justify-between gap-1 text-[10px] text-slate-500 sm:gap-2 sm:text-xs">
                      <span className="truncate">
                        {product.klasifikasi === 'LOCAL'
                          ? lang === 'id'
                            ? 'Lokal'
                            : 'Local'
                          : lang === 'id'
                            ? 'Impor'
                            : 'Import'}
                        {' · '}
                        {product.negara}
                        {product.berat > 0 && (
                          <span className="hidden sm:inline">{` · ${formatWeight(product.berat)}`}</span>
                        )}
                      </span>
                      <span className="hidden font-mono text-[11px] text-slate-400 tabular-nums shrink-0 sm:inline">
                        #{String(product.no).padStart(3, '0')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-1 text-left cursor-pointer sm:mt-2"
                    >
                      <h3 className="font-display text-[11px] font-semibold leading-tight text-slate-900 line-clamp-2 group-hover:text-[#1D4ED8] transition-colors sm:text-sm sm:leading-snug lg:text-base">
                        {product.nama}
                      </h3>
                    </button>

                    <p className="mt-1.5 hidden line-clamp-2 text-xs leading-relaxed text-slate-600 sm:block">
                      {product.fungsi || divisionLabel(product.division)}
                    </p>

                    <div className="mt-auto pt-2 sm:pt-4">
                      <div className="hidden items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 sm:flex">
                        <span className="truncate font-medium text-slate-700">
                          {divisionLabel(product.division)}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 truncate shrink-0">
                          {product.standards[0] ?? product.sku}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-2 sm:mt-4 sm:gap-3">
                        <label
                          className={`hidden items-center gap-1.5 text-xs select-none sm:inline-flex ${
                            compareDisabled
                              ? 'text-slate-300 cursor-not-allowed'
                              : 'text-slate-600 hover:text-slate-900 cursor-pointer'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isCompared}
                            disabled={compareDisabled}
                            onChange={() => onToggleCompare(product.no)}
                            className="h-3.5 w-3.5 rounded border-slate-300 accent-[#1D4ED8]"
                          />
                          <span>{lang === 'id' ? 'Bandingkan' : 'Compare'}</span>
                        </label>

                        <div className="flex w-full items-center gap-2 sm:w-auto">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="hidden items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 whitespace-nowrap cursor-pointer sm:inline-flex"
                          >
                            <span>{lang === 'id' ? 'Detail' : 'Details'}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToQuote(product.no)}
                            className={`inline-flex w-full items-center justify-center gap-1 rounded px-1.5 py-1 text-[10px] font-medium transition-colors whitespace-nowrap cursor-pointer sm:w-auto sm:rounded-md sm:px-3 sm:py-1.5 sm:text-xs ${
                              inQuote
                                ? 'bg-slate-900 text-white hover:bg-slate-800'
                                : 'bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
                            }`}
                          >
                            {inQuote ? (
                              <>
                                <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                                <span>
                                  <span className="sm:hidden">{lang === 'id' ? 'Ada' : 'Added'}</span>
                                  <span className="hidden sm:inline">
                                    {lang === 'id' ? 'Ditambahkan' : 'Added'}
                                  </span>
                                </span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                                <span>
                                  <span className="sm:hidden">{lang === 'id' ? 'Pesan' : 'Quote'}</span>
                                  <span className="hidden sm:inline">
                                    {lang === 'id' ? 'Penawaran' : 'Quote'}
                                  </span>
                                </span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[860px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-medium text-slate-500">
                  <th className="py-3 pl-4 pr-3">No / SKU</th>
                  <th className="px-3 py-3">{lang === 'id' ? 'Nama Produk' : 'Product Name'}</th>
                  <th className="px-3 py-3">{lang === 'id' ? 'Asal' : 'Origin'}</th>
                  <th className="px-3 py-3">{lang === 'id' ? 'Berat' : 'Weight'}</th>
                  <th className="px-3 py-3">{lang === 'id' ? 'Standar' : 'Standards'}</th>
                  <th className="py-3 pl-3 pr-4 text-right">{lang === 'id' ? 'Aksi' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageItems.map((product) => {
                  const inQuote = quoteIds.has(product.no);
                  const isCompared = compareIds.includes(product.no);
                  const compareDisabled = !isCompared && compareIds.length >= 3;

                  return (
                    <tr key={product.no} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-3.5 pl-4 pr-3 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={isCompared}
                            disabled={compareDisabled}
                            onChange={() => onToggleCompare(product.no)}
                            aria-label={`${lang === 'id' ? 'Bandingkan' : 'Compare'} ${product.nama}`}
                            className="h-3.5 w-3.5 rounded border-slate-300 accent-[#1D4ED8]"
                          />
                          <span>{product.sku}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left font-medium text-slate-900 hover:text-[#1D4ED8] cursor-pointer"
                        >
                          {product.nama}
                        </button>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {divisionLabel(product.division)}
                          {product.standards.length > 0 ? ` · ${product.standards.join(' · ')}` : ''}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-700 whitespace-nowrap">
                        <div>
                          {product.klasifikasi === 'LOCAL'
                            ? lang === 'id'
                              ? 'Lokal'
                              : 'Local'
                            : lang === 'id'
                              ? 'Impor'
                              : 'Import'}
                        </div>
                        <div className="text-slate-400">{product.negara}</div>
                      </td>
                      <td className="px-3 py-3.5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {formatWeight(product.berat)}
                      </td>
                      <td className="px-3 py-3.5 font-mono text-xs text-slate-600 whitespace-nowrap">
                        {product.standards.length > 0 ? product.standards.join(' · ') : '—'}
                      </td>
                      <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="px-2 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 cursor-pointer"
                          >
                            {lang === 'id' ? 'Detail' : 'Details'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToQuote(product.no)}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                              inQuote
                                ? 'bg-slate-900 text-white hover:bg-slate-800'
                                : 'bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
                            }`}
                          >
                            {inQuote
                              ? lang === 'id'
                                ? 'Di Daftar'
                                : 'Added'
                              : lang === 'id'
                                ? '+ Penawaran'
                                : '+ Quote'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && !loadError && totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6"
          >
            <p className="text-xs text-slate-500 tabular-nums">
              {lang === 'id'
                ? `Menampilkan ${(safePage - 1) * PER_PAGE + 1}–${Math.min(
                    safePage * PER_PAGE,
                    filteredProducts.length
                  )} dari ${filteredProducts.length} produk`
                : `Showing ${(safePage - 1) * PER_PAGE + 1}–${Math.min(
                    safePage * PER_PAGE,
                    filteredProducts.length
                  )} of ${filteredProducts.length} products`}
            </p>

            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => goToPage(safePage - 1)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer lg:min-h-[36px] lg:px-3"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{lang === 'id' ? 'Sebelumnya' : 'Prev'}</span>
              </button>

              <span className="px-3 font-mono text-xs text-slate-600 tabular-nums">
                {safePage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => goToPage(safePage + 1)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer lg:min-h-[36px] lg:px-3"
              >
                <span>{lang === 'id' ? 'Berikutnya' : 'Next'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </section>
  );
}
