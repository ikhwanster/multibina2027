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
  X,
} from 'lucide-react';
import { COUNTRY_LABELS, DIVISIONS, formatIdr, formatWeight } from '../data/content';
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

type SortKey = 'default' | 'price-asc' | 'price-desc' | 'name' | 'weight-desc';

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

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => {
        if (a.harga === 0 && b.harga === 0) return a.no - b.no;
        if (a.harga === 0) return 1;
        if (b.harga === 0) return -1;
        return a.harga - b.harga;
      });
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.harga - a.harga);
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
    <section id="katalog" className="border-t border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {lang === 'id' ? 'Katalog Produk Interaktif' : 'Interactive Product Catalog'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              {lang === 'id'
                ? 'Jelajahi 660 instrumen & perangkat laboratorium resmi'
                : 'Browse 660 laboratory, civil & didactic instruments'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {lang === 'id'
                ? 'Data produk, harga referensi, negara asal, berat, serta klasifikasi Lokal/Impor bersumber langsung dari e-katalog Multibina.'
                : 'Live product data, reference IDR pricing, country of origin, weight, and Local/Import classification sourced from the Multibina e-catalog.'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-end text-sm text-slate-500 tabular-nums">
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

        {/* Division tabs */}
        <div className="mt-10 flex items-center gap-1 overflow-x-auto border-b border-slate-200 pb-px">
          {DIVISIONS.map((tab) => {
            const active = division === tab.id;
            const count = divisionCounts[tab.id] ?? 0;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDivision(tab.id)}
                className={`relative -mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#1D4ED8] text-[#1D4ED8]'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <span>{tab.label[lang]}</span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Filter toolbar */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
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
                  ? 'Cari nama, tipe/SKU, fungsi, atau standar...'
                  : 'Search name, model/SKU, function, or standard...'
              }
              aria-label={lang === 'id' ? 'Cari produk' : 'Search products'}
              className="h-10 w-full rounded-md border border-slate-200 bg-[#F8FAFC] pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Classification segmented control */}
            <div className="inline-flex h-10 items-center rounded-md border border-slate-200 bg-[#F1F5F9] p-0.5 text-xs">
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
              className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none cursor-pointer"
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
              className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none cursor-pointer"
            >
              <option value="default">{lang === 'id' ? 'Urutan Katalog' : 'Catalog Order'}</option>
              <option value="price-asc">{lang === 'id' ? 'Harga Terendah' : 'Price: Low to High'}</option>
              <option value="price-desc">{lang === 'id' ? 'Harga Tertinggi' : 'Price: High to Low'}</option>
              <option value="name">{lang === 'id' ? 'Nama A–Z' : 'Name A–Z'}</option>
              <option value="weight-desc">{lang === 'id' ? 'Berat Terbesar' : 'Heaviest First'}</option>
            </select>

            <div className="inline-flex rounded-md border border-slate-200 bg-[#F1F5F9] p-0.5">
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
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <div className="aspect-[4/3] animate-pulse bg-slate-100" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
                  <div className="h-5 w-4/5 animate-pulse rounded bg-slate-100" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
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
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((product) => {
              const inQuote = quoteIds.has(product.no);
              const isCompared = compareIds.includes(product.no);
              const compareDisabled = !isCompared && compareIds.length >= 3;

              return (
                <article
                  key={product.no}
                  className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-white p-4 text-left cursor-pointer"
                  >
                    <CatalogImage
                      product={product}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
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
                        {product.berat > 0 ? ` · ${formatWeight(product.berat)}` : ''}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                        #{String(product.no).padStart(3, '0')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-2 text-left cursor-pointer"
                    >
                      <h3 className="font-display text-base font-semibold leading-snug text-slate-900 line-clamp-2 group-hover:text-[#1D4ED8] transition-colors">
                        {product.nama}
                      </h3>
                    </button>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {product.fungsi || divisionLabel(product.division)}
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="flex items-baseline justify-between gap-2 border-t border-slate-100 pt-3">
                        <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                          {formatIdr(product.harga, lang)}
                        </span>
                        <span className="text-[11px] text-slate-400 truncate">
                          {product.standards[0] ?? product.sku}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <label
                          className={`inline-flex items-center gap-1.5 text-xs select-none ${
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

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 whitespace-nowrap cursor-pointer"
                          >
                            <span>{lang === 'id' ? 'Detail' : 'Details'}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToQuote(product.no)}
                            className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              inQuote
                                ? 'bg-slate-900 text-white hover:bg-slate-800'
                                : 'bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
                            }`}
                          >
                            {inQuote ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{lang === 'id' ? 'Ditambahkan' : 'Added'}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{lang === 'id' ? 'Penawaran' : 'Quote'}</span>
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
                  <th className="px-3 py-3 text-right">{lang === 'id' ? 'Harga Referensi' : 'Ref. Price'}</th>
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
                      <td className="px-3 py-3.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatIdr(product.harga, lang)}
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

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => goToPage(safePage - 1)}
                className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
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
                className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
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
