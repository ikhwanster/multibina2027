import { useEffect, useState } from 'react';
import { Check, Copy, Download, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, formatIdr } from '../data/content';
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
  const estimatedSubtotal = resolved.reduce(
    (acc, row) => acc + (row.product.harga > 0 ? row.product.harga * row.quantity : 0),
    0
  );
  const hasUnpricedItems = resolved.some((row) => !row.product.harga || row.product.harga < 10);

  const buildSummaryText = () => {
    const header =
      lang === 'id'
        ? 'Daftar Permintaan Penawaran — PT. Multibina Teknika Utama'
        : 'Request for Quotation List — PT. Multibina Teknika Utama';
    const rows = resolved.map(
      (r, idx) =>
        `${idx + 1}. [${r.product.sku}] ${r.product.nama} (${r.product.klasifikasi}/${r.product.negara}) — Qty: ${r.quantity} × ${formatIdr(r.product.harga, lang)}`
    );
    const totalLine =
      estimatedSubtotal > 0
        ? `\n${lang === 'id' ? 'Estimasi Subtotal Referensi' : 'Estimated Reference Subtotal'}: ${formatIdr(estimatedSubtotal, lang)}${hasUnpricedItems ? (lang === 'id' ? ' (+ item konfirmasi harga)' : ' (+ items pending quote)') : ''}`
        : '';
    return [header, '', ...rows, totalLine].filter(Boolean).join('\n');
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
    const header = 'No,Catalog No,SKU,Product Name,Classification,Origin,Weight (kg),Unit Ref Price (IDR),Quantity,Subtotal (IDR)';
    const rows = resolved.map((r, i) =>
      [
        i + 1,
        r.product.no,
        `"${r.product.sku}"`,
        `"${r.product.nama.replace(/"/g, '""')}"`,
        r.product.klasifikasi,
        r.product.negara,
        r.product.berat,
        r.product.harga,
        r.quantity,
        r.product.harga * r.quantity,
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
        className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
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
                className="mt-5 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {lang === 'id' ? 'Kembali ke Katalog' : 'Browse Catalog'}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {resolved.map(({ product, quantity }) => (
                <li key={product.no} className="flex gap-4 py-4">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded border border-slate-200 bg-white p-1.5">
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
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-slate-900 leading-snug line-clamp-2">
                      {product.nama}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums">
                        {formatIdr(product.harga, lang)}
                      </span>
                      <div className="inline-flex items-center rounded border border-slate-200">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.no, quantity - 1)}
                          aria-label="Kurangi"
                          className="inline-flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-medium text-slate-900 tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.no, quantity + 1)}
                          aria-label="Tambah"
                          className="inline-flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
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
          <div className="border-t border-slate-200 bg-[#F8FAFC] p-6">
            <div className="mb-4 flex items-baseline justify-between gap-2">
              <span className="text-xs text-slate-600">
                {lang === 'id' ? 'Estimasi Subtotal Ref.' : 'Est. Ref. Subtotal'}
              </span>
              <div className="text-right">
                <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  {estimatedSubtotal > 0 ? formatIdr(estimatedSubtotal, lang) : formatIdr(0, lang)}
                </p>
                {hasUnpricedItems && (
                  <p className="text-[11px] text-slate-500">
                    {lang === 'id'
                      ? 'Termasuk item konfirmasi harga'
                      : 'Excludes items pending quote'}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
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
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{lang === 'id' ? 'Unduh CSV' : 'Export CSV'}</span>
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(buildSummaryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'id' ? 'Kirim Daftar via WhatsApp' : 'Send List via WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={onProceedToInquiry}
              className="mt-2.5 flex w-full items-center justify-center rounded-md bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
            >
              {lang === 'id'
                ? 'Lanjutkan ke Formulir Penawaran'
                : 'Proceed to Quote Request'}
            </button>

            <button
              type="button"
              onClick={onClearAll}
              className="mt-3 block w-full text-center text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              {lang === 'id' ? 'Kosongkan daftar' : 'Clear all items'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
