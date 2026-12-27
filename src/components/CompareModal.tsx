import { useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { COUNTRY_LABELS, DIVISIONS, formatWeight } from '../data/content';
import type { Lang, ProductItem } from '../types/catalog';
import { CatalogImage } from './CatalogImage';

interface CompareModalProps {
  open: boolean;
  products: ProductItem[];
  lang: Lang;
  onClose: () => void;
  onRemove: (productId: number) => void;
  onAddToQuote: (productId: number) => void;
}

export function CompareModal({
  open,
  products,
  lang,
  onClose,
  onRemove,
  onAddToQuote,
}: CompareModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || products.length === 0) return null;

  const divisionLabel = (id: ProductItem['division']) =>
    DIVISIONS.find((d) => d.id === id)?.label[lang] ?? id;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 backdrop-blur-[2px] md:items-center md:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl md:max-h-[90vh] md:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-slate-300 md:hidden"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6 sm:py-4">
          <div className="min-w-0 pr-2">
            <h3 id="compare-modal-title" className="font-display text-base font-bold text-slate-900 sm:text-lg">
              {lang === 'id' ? 'Perbandingan Spesifikasi Produk' : 'Side-by-Side Product Comparison'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'id'
                ? `Membandingkan ${products.length} produk secara berdampingan.`
                : `Comparing ${products.length} selected products side-by-side.`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup perbandingan' : 'Close comparison'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer md:h-9 md:w-9"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-auto px-4 py-4 pb-safe sm:p-6">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 align-top">
                <th className="sticky left-0 z-10 w-28 bg-white pb-4 pr-3 text-xs font-medium text-slate-500 sm:w-40 sm:pr-4">
                  {lang === 'id' ? 'Parameter' : 'Parameter'}
                </th>
                {products.map((p) => (
                  <th key={p.no} className="min-w-[180px] pb-4 px-3 align-top sm:px-4">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-slate-200 bg-white p-3">
                      <CatalogImage product={p} className="h-full w-full object-contain" />
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-medium text-slate-500 tabular-nums">
                          {p.sku}
                        </p>
                        <p className="mt-0.5 font-display text-xs font-semibold text-slate-900 leading-snug sm:text-sm">
                          {p.nama}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(p.no)}
                        aria-label={`${lang === 'id' ? 'Hapus' : 'Remove'} ${p.nama}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              <tr>
                <td className="sticky left-0 z-10 bg-white py-3 pr-3 font-medium text-slate-500 sm:pr-4">
                  {lang === 'id' ? 'Divisi' : 'Division'}
                </td>
                {products.map((p) => (
                  <td key={p.no} className="px-3 py-3 text-slate-800 sm:px-4">
                    {divisionLabel(p.division)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="sticky left-0 z-10 bg-white py-3 pr-3 font-medium text-slate-500 sm:pr-4">
                  {lang === 'id' ? 'Klasifikasi & Asal' : 'Classification & Origin'}
                </td>
                {products.map((p) => (
                  <td key={p.no} className="px-3 py-3 text-slate-800 sm:px-4">
                    <div className="font-medium">
                      {p.klasifikasi === 'LOCAL'
                        ? lang === 'id'
                          ? 'Lokal'
                          : 'Local'
                        : lang === 'id'
                          ? 'Impor'
                          : 'Import'}
                    </div>
                    <div className="text-xs text-slate-500">
                      {COUNTRY_LABELS[p.negara] ?? p.negara} ({p.negara})
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="sticky left-0 z-10 bg-white py-3 pr-3 font-medium text-slate-500 sm:pr-4">
                  {lang === 'id' ? 'Berat' : 'Weight'}
                </td>
                {products.map((p) => (
                  <td key={p.no} className="px-3 py-3 font-mono text-xs text-slate-800 tabular-nums sm:px-4">
                    {formatWeight(p.berat)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="sticky left-0 z-10 bg-white py-3 pr-3 font-medium text-slate-500 sm:pr-4">
                  {lang === 'id' ? 'Standar' : 'Standards'}
                </td>
                {products.map((p) => (
                  <td key={p.no} className="px-3 py-3 font-mono text-xs text-slate-800 sm:px-4">
                    {p.standards.length > 0 ? p.standards.join(' · ') : '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="sticky left-0 z-10 bg-white py-3 pr-3 align-top font-medium text-slate-500 sm:pr-4">
                  {lang === 'id' ? 'Fungsi' : 'Function'}
                </td>
                {products.map((p) => (
                  <td key={p.no} className="px-3 py-3 align-top text-xs leading-relaxed text-slate-600 sm:px-4">
                    {p.fungsi || '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="sticky left-0 z-10 bg-white py-4 pr-3 sm:pr-4" />
                {products.map((p) => (
                  <td key={p.no} className="px-3 py-4 sm:px-4">
                    <button
                      type="button"
                      onClick={() => onAddToQuote(p.no)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-md bg-[#1D4ED8] px-3 py-2 text-xs font-medium text-white hover:bg-[#1E40AF] cursor-pointer whitespace-nowrap md:min-h-[38px]"
                    >
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{lang === 'id' ? 'Tambah' : 'Add to Quote'}</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
