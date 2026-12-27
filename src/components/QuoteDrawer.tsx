import { useEffect, useState } from 'react';
import { Check, Copy, Download, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatWeight } from '../data/content';
import type { Lang, ProductItem, QuoteItem } from '../types/catalog';
import { CatalogImage } from './CatalogImage';

interface QuoteDrawerProps {
  open: boolean;
  products: ProductItem[];
  items: QuoteItem[];
  lang: Lang;
  onClose: () => void;
  onUpdateQty: (productId: number, qty: number) => void;
  onRemove: (productId: number) => void;
  onClearAll: () => void;
  onProceedToInquiry: () => void;
}

export function QuoteDrawer({
  open,
  products,
  items,
  lang,
  onClose,
  onUpdateQty,
  onRemove,
  onClearAll,
  onProceedToInquiry,
}: QuoteDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const productMap = new Map(products.map((p) => [p.no, p]));

  const resolved = items
    .map((item) => {
      const product = productMap.get(item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totalUnits = resolved.reduce((acc, row) => acc + row.quantity, 0);

  const buildSummaryText = () => {
    const header =
      lang === 'id'
        ? 'Daftar Permintaan Penawaran — PT. Multibina Teknika Utama'
        : 'Request for Quotation List — PT. Multibina Teknika Utama';
    const rows = resolved.map(
      (r, idx) =>
        `${idx + 1}. [${r.product.sku}] ${r.product.nama} (${r.product.klasifikasi}/${r.product.negara}) — Qty: ${r.quantity}`
    );
    return [header, '', ...rows].join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleExportCsv = () => {
    const header = 'No,Catalog No,SKU,Product Name,Classification,Origin,Weight (kg),Quantity';
    const rows = resolved.map((r, i) =>
      [
        i + 1,
        r.product.no,
        `"${r.product.sku}"`,
        `"${r.product.nama.replace(/"/g, '""')}"`,
        r.product.klasifikasi,
        r.product.negara,
        r.product.berat,
        r.quantity,
      ].join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Multibina_RFQ_List.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-full flex-col border-l border-slate-200 bg-white shadow-2xl sm:max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 sm:px-6 sm:py-4">
          <div>
            <h3 id="quote-drawer-title" className="font-display text-lg font-bold text-slate-900">
              {lang === 'id' ? 'Daftar Penawaran' : 'Quote List'}
            </h3>
            <p className="text-xs text-slate-500 tabular-nums">
              {lang === 'id'
                ? `${resolved.length} jenis produk · ${totalUnits} total unit`
                : `${resolved.length} product lines · ${totalUnits} total units`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup daftar penawaran' : 'Close quote list'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer sm:h-9 sm:w-9"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4">
          {resolved.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-base font-semibold text-slate-900">
                {lang === 'id' ? 'Daftar penawaran masih kosong' : 'Your quote list is empty'}
              </p>
              <p className="mt-2 max-w-xs text-sm text-slate-500">
                {lang === 'id'
                  ? 'Pilih produk dari katalog untuk menyusun daftar permintaan penawaran (RFQ) Anda.'
                  : 'Select instruments from the catalog to build your request for quotation list.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {lang === 'id' ? 'Kembali ke Katalog' : 'Browse Catalog'}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {resolved.map(({ product, quantity }) => (
                <li key={product.no} className="flex gap-3.5 py-4 sm:gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded border border-slate-200 bg-white p-1.5 sm:w-20">
                    <CatalogImage product={product} className="h-full w-full object-contain" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                        {product.sku} · {product.negara}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemove(product.no)}
                        aria-label={`${lang === 'id' ? 'Hapus' : 'Remove'} ${product.nama}`}
                        className="-mr-2 -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer sm:h-7 sm:w-7"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-slate-900 leading-snug line-clamp-2">
                      {product.nama}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {formatWeight(product.berat)}
                      </span>
                      <div className="inline-flex items-center rounded border border-slate-200">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.no, quantity - 1)}
                          aria-label="Kurangi"
                          className="inline-flex h-9 w-9 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer sm:h-7 sm:w-7"
                        >
                          <Minus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-medium text-slate-900 tabular-nums sm:w-7">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.no, quantity + 1)}
                          aria-label="Tambah"
                          className="inline-flex h-9 w-9 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer sm:h-7 sm:w-7"
                        >
                          <Plus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {resolved.length > 0 && (
          <div className="border-t border-slate-200 bg-[#F8FAFC] p-4 pb-safe sm:p-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap sm:min-h-[38px]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {copied
                    ? lang === 'id'
                      ? 'Tersalin'
                      : 'Copied'
                    : lang === 'id'
                      ? 'Salin Daftar'
                      : 'Copy List'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap sm:min-h-[38px]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{lang === 'id' ? 'Unduh CSV' : 'Export CSV'}</span>
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(buildSummaryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 sm:min-h-[38px]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'id' ? 'Kirim Daftar via WhatsApp' : 'Send List via WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={onProceedToInquiry}
              className="mt-2.5 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
            >
              {lang === 'id'
                ? 'Lanjutkan ke Formulir Penawaran'
                : 'Proceed to Quote Request'}
            </button>

            <button
              type="button"
              onClick={onClearAll}
              className="mt-2 flex min-h-[36px] w-full items-center justify-center text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              {lang === 'id' ? 'Kosongkan daftar' : 'Clear all items'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
