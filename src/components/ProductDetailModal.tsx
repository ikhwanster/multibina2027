import { useEffect, useState } from 'react';
import { Check, Download, MessageCircle, Minus, Plus, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COUNTRY_LABELS,
  DIVISIONS,
  formatWeight,
} from '../data/content';
import type { Lang, ProductItem } from '../types/catalog';
import { CatalogImage } from './CatalogImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  lang: Lang;
  inQuote: boolean;
  onClose: () => void;
  onAddToQuote: (productId: number, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  lang,
  inQuote,
  onClose,
  onAddToQuote,
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.no]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const divisionLabel =
    DIVISIONS.find((d) => d.id === product.division)?.label[lang] ?? product.division;
  const countryName = COUNTRY_LABELS[product.negara] ?? product.negara;
  const klasLabel =
    product.klasifikasi === 'LOCAL'
      ? lang === 'id'
        ? 'Lokal'
        : 'Local'
      : lang === 'id'
        ? 'Impor'
        : 'Import';

  const waHref = buildWhatsAppUrl(
    `Halo Multibina, saya ingin menanyakan penawaran & ketersediaan untuk:\n• [${product.sku}] ${product.nama}\n• Jumlah: ${qty} unit`
  );

  const downloadSpecSheet = () => {
    const lines = [
      `PT. MULTIBINA TEKNIKA UTAMA — RINGKASAN SPESIFIKASI`,
      `==================================================`,
      `No. Katalog   : #${product.no}`,
      `Kode / SKU    : ${product.sku}`,
      `Nama Produk   : ${product.nama}`,
      `Divisi        : ${divisionLabel}`,
      `Klasifikasi   : ${klasLabel}`,
      `Negara Asal   : ${countryName} (${product.negara})`,
      `Berat         : ${formatWeight(product.berat)}`,
      `Standar       : ${product.standards.length > 0 ? product.standards.join(', ') : '-'}`,
      ``,
      `FUNGSI`,
      product.fungsi || '-',
      ``,
      `SPESIFIKASI TEKNIS`,
      product.spec || '-',
      ``,
      `Kontak Penawaran : sales@multibina.co.id | (+62) 21-5011-0657 | WA +62 812-1306-4123`,
      `Ruko Crystal Lane No. 9, Jl. Bhayangkara, Serpong Utara, Tangerang Selatan`,
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Multibina_${product.sku.replace(/[^a-zA-Z0-9_-]/g, '_')}_Spec.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 backdrop-blur-[2px] md:items-center md:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl md:max-h-[90vh] md:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-slate-300 md:hidden"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 sm:gap-2 sm:text-xs">
            <span className="font-mono font-medium text-slate-800 tabular-nums">
              #{String(product.no).padStart(3, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-700">{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span>{klasLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{countryName}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup detail' : 'Close details'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer md:h-9 md:w-9"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-slate-200 bg-white p-4">
                <CatalogImage product={product} className="h-full w-full object-contain" />
              </div>

              <div className="mt-4 divide-y divide-slate-100 rounded-md border border-slate-200 bg-[#F8FAFC] text-xs">
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-slate-500">{lang === 'id' ? 'Divisi' : 'Division'}</span>
                  <span className="font-medium text-slate-900">{divisionLabel}</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-slate-500">{lang === 'id' ? 'Klasifikasi' : 'Classification'}</span>
                  <span className="font-medium text-slate-900">{klasLabel}</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-slate-500">{lang === 'id' ? 'Negara Asal' : 'Origin'}</span>
                  <span className="font-medium text-slate-900">
                    {countryName} ({product.negara})
                  </span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-slate-500">{lang === 'id' ? 'Estimasi Berat' : 'Weight'}</span>
                  <span className="font-mono font-medium text-slate-900 tabular-nums">
                    {formatWeight(product.berat)}
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="text-xs font-medium text-[#1D4ED8]">{divisionLabel}</p>
              <h3
                id="product-modal-title"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 leading-snug"
              >
                {product.nama}
              </h3>
              {product.standards.length > 0 && (
                <p className="mt-1.5 font-mono text-xs text-slate-500">
                  {product.standards.join(' · ')}
                </p>
              )}

              {product.fungsi && (
                <div className="mt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                    {lang === 'id' ? 'Fungsi Utama' : 'Primary Function'}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {product.fungsi}
                  </p>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                  {lang === 'id' ? 'Spesifikasi Teknis' : 'Technical Specifications'}
                </h4>
                <div className="mt-2 rounded-md border border-slate-200 bg-[#F8FAFC] p-4 text-xs leading-relaxed text-slate-700 whitespace-pre-line font-mono sm:text-[13px]">
                  {product.spec || (lang === 'id' ? 'Hubungi tim sales untuk brosur spesifikasi lengkap.' : 'Contact our sales team for the full specification sheet.')}
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                {lang === 'id'
                  ? 'Hubungi tim sales kami melalui formulir penawaran atau WhatsApp untuk informasi harga resmi dan ketersediaan unit.'
                  : 'Contact our sales team via the quote form or WhatsApp for formal pricing and unit availability.'}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-[#F8FAFC] px-4 py-3 pb-safe sm:px-6 sm:py-4">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between md:gap-3">
            <div className="grid grid-cols-2 gap-2 md:flex md:items-center">
              <button
                type="button"
                onClick={downloadSpecSheet}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap md:min-h-[38px]"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'id' ? 'Unduh Spek' : 'Download Spec'}</span>
              </button>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap md:min-h-[38px]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'id' ? 'WhatsApp' : 'WhatsApp'}</span>
              </a>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="inline-flex shrink-0 items-center rounded-md border border-slate-300 bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="inline-flex h-11 w-11 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer md:h-9 md:w-9"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-medium text-slate-900 tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Tambah jumlah"
                  className="inline-flex h-11 w-11 items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer md:h-9 md:w-9"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToQuote(product.no, qty)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer whitespace-nowrap md:min-h-[38px] md:flex-none md:px-5"
              >
                {inQuote ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Perbarui Daftar' : 'Update Quote List'}</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Tambah ke Penawaran' : 'Add to Quote'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
