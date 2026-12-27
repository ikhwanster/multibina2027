import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../data/content';
import type { InquiryRecord, Lang, ProductItem, QuoteItem } from '../types/catalog';

interface ContactSectionProps {
  lang: Lang;
  products: ProductItem[];
  quoteItems: QuoteItem[];
  prefillTopic: string;
  onInquirySaved: (record: InquiryRecord) => void;
  recentInquiries: InquiryRecord[];
}

export function ContactSection({
  lang,
  products,
  quoteItems,
  prefillTopic,
  onInquirySaved,
  recentInquiries,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('quotation');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefillTopic) {
      setTopic(prefillTopic);
    }
  }, [prefillTopic]);

  const productMap = new Map(products.map((p) => [p.no, p]));

  const quoteSummaryLines = quoteItems
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product) return null;
      return `${product.sku} — ${product.nama} (${item.quantity} unit)`;
    })
    .filter((x): x is string => Boolean(x));

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) {
      next.name = lang === 'id' ? 'Nama lengkap wajib diisi.' : 'Full name is required.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = lang === 'id' ? 'Masukkan alamat email yang valid.' : 'Enter a valid email address.';
    }
    if (phone.trim() && !/^[0-9+\-()\s]{7,20}$/.test(phone.trim())) {
      next.phone = lang === 'id' ? 'Format nomor telepon tidak valid.' : 'Invalid phone number format.';
    }
    if (!message.trim() && quoteSummaryLines.length === 0) {
      next.message =
        lang === 'id'
          ? 'Tuliskan kebutuhan teknis atau pilih produk dari katalog.'
          : 'Describe your inquiry or add products from the catalog.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refCode = `MB-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const record: InquiryRecord = {
      id: refCode,
      submittedAt: new Date().toLocaleString(lang === 'id' ? 'id-ID' : 'en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      name: name.trim(),
      organization: organization.trim() || '-',
      email: email.trim(),
      phone: phone.trim() || '-',
      topic,
      message: message.trim() || quoteSummaryLines.join('; '),
      itemsCount: quoteItems.length,
    };

    onInquirySaved(record);
    setSubmittedRef(refCode);
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  const topicLabels: Record<string, string> =
    lang === 'id'
      ? {
          quotation: 'Permintaan Penawaran Produk (RFQ)',
          calibration: 'Layanan Kalibrasi Berkala',
          recondition: 'Rekondisi Mesin Uji',
          retrofit: 'Retrofit & Modernisasi Digital',
          commissioning: 'Instalasi & Pelatihan Lab',
          general: 'Konsultasi Umum / Akses Multibinalab',
        }
      : {
          quotation: 'Product Quotation (RFQ)',
          calibration: 'Periodic Calibration Service',
          recondition: 'Equipment Reconditioning',
          retrofit: 'Retrofit & Digital Upgrade',
          commissioning: 'Installation & Lab Training',
          general: 'General Inquiry / Multibinalab Access',
        };

  return (
    <section id="kontak" className="border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {lang === 'id' ? 'Hubungi Kami' : 'Contact & Quotations'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              {lang === 'id'
                ? 'Diskusikan kebutuhan pengadaan & layanan teknis Anda'
                : 'Discuss your procurement & technical service needs'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {lang === 'id'
                ? 'Tim sales engineering PT. Multibina Teknika Utama siap membantu pemetaan spesifikasi teknis, penawaran resmi, serta penjadwalan kalibrasi untuk institusi dan proyek Anda.'
                : 'Our sales engineering team supports technical specification matching, formal quotations, and calibration scheduling for institutions and active projects.'}
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-200 pt-8 text-sm">
              <div className="flex gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">
                    {lang === 'id' ? 'Kantor Pusat' : 'Head Office'}
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-600">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">
                    {lang === 'id' ? 'Telepon' : 'Telephone'}
                  </p>
                  <div className="mt-1 flex flex-col gap-0.5 font-mono text-xs text-slate-600 tabular-nums sm:text-sm">
                    {COMPANY_INFO.phones.map((ph) => (
                      <span key={ph}>{ph}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">WhatsApp Sales</p>
                  <a
                    href={buildWhatsAppUrl('Halo Multibina, saya ingin berkonsultasi mengenai produk e-katalog.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-mono text-xs text-slate-600 hover:text-[#1D4ED8] hover:underline tabular-nums sm:text-sm"
                  >
                    {COMPANY_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-slate-900">Email</p>
                  <div className="mt-1 flex flex-col gap-0.5 text-slate-600">
                    {COMPANY_INFO.emails.map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        className="hover:text-[#1D4ED8] hover:underline"
                      >
                        {em}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
              <p>{COMPANY_INFO.hours[lang]}</p>
              <p className="mt-1">
                {lang === 'id'
                  ? `Portal katalog privat prinsipal: ${COMPANY_INFO.catalogPortal}`
                  : `Private principal catalog portal: ${COMPANY_INFO.catalogPortal}`}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              {submittedRef ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {lang === 'id'
                      ? 'Permintaan berhasil dicatat'
                      : 'Inquiry recorded successfully'}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    {lang === 'id'
                      ? 'Simpan nomor referensi ini untuk tindak lanjut bersama tim kami di sales@multibina.co.id.'
                      : 'Keep this reference number for follow-up with our team at sales@multibina.co.id.'}
                  </p>
                  <p className="mt-4 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {submittedRef}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {lang === 'id'
                      ? 'Catatan: Pratinjau ini menyimpan riwayat permintaan di browser Anda (localStorage).'
                      : 'Note: This preview saves your submitted inquiry history locally in your browser.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-6 rounded-md bg-[#1D4ED8] px-5 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] cursor-pointer"
                  >
                    {lang === 'id' ? 'Buat Permintaan Baru' : 'Send Another Inquiry'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-name" className="block text-xs font-medium text-slate-700">
                        {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none lg:h-10"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-org" className="block text-xs font-medium text-slate-700">
                        {lang === 'id' ? 'Instansi / Perusahaan' : 'Organization / Company'}
                      </label>
                      <input
                        id="inq-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none lg:h-10"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-email" className="block text-xs font-medium text-slate-700">
                        {lang === 'id' ? 'Email Kantor / Institusi *' : 'Work Email *'}
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none lg:h-10"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-phone" className="block text-xs font-medium text-slate-700">
                        {lang === 'id' ? 'Telepon / WhatsApp' : 'Phone / WhatsApp'}
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+62 812 ..."
                        className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none lg:h-10"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-topic" className="block text-xs font-medium text-slate-700">
                      {lang === 'id' ? 'Kebutuhan Utama' : 'Inquiry Type'}
                    </label>
                    <select
                      id="inq-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none cursor-pointer lg:h-10"
                    >
                      {Object.entries(topicLabels).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {quoteSummaryLines.length > 0 && (
                    <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs">
                      <p className="font-medium text-slate-800">
                        {lang === 'id'
                          ? `Terlampir dari Daftar Penawaran (${quoteSummaryLines.length} item):`
                          : `Attached from Quote List (${quoteSummaryLines.length} items):`}
                      </p>
                      <ul className="mt-1.5 space-y-1 font-mono text-[11px] text-slate-600">
                        {quoteSummaryLines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <label htmlFor="inq-msg" className="block text-xs font-medium text-slate-700">
                      {lang === 'id' ? 'Rincian Kebutuhan / Catatan Teknis' : 'Project Details / Technical Notes'}
                    </label>
                    <textarea
                      id="inq-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'id'
                          ? 'Sebutkan standar uji (ASTM/SNI/EN), lokasi pengiriman, atau jadwal kalibrasi yang diinginkan...'
                          : 'Mention test standards (ASTM/EN/SNI), delivery location, or preferred calibration window...'
                      }
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <p className="text-center text-xs text-slate-500 sm:text-left">
                      {lang === 'id'
                        ? 'Respon estimasi 1 hari kerja.'
                        : 'Typical response within 1 business day.'}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer whitespace-nowrap sm:w-auto"
                    >
                      {lang === 'id' ? 'Kirim Permintaan' : 'Submit Inquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {recentInquiries.length > 0 && (
              <div className="mt-4 rounded-md border border-slate-200 bg-white px-5 py-4 text-xs">
                <p className="font-medium text-slate-800">
                  {lang === 'id' ? 'Riwayat Permintaan Tersimpan' : 'Saved Local Inquiry History'}
                </p>
                <div className="mt-2 divide-y divide-slate-100">
                  {recentInquiries.slice(0, 3).map((rec) => (
                    <div key={rec.id} className="flex items-center justify-between gap-3 py-2 text-slate-600">
                      <div className="min-w-0 truncate">
                        <span className="font-mono font-medium text-slate-900 tabular-nums">
                          {rec.id}
                        </span>
                        <span className="mx-2 text-slate-300">·</span>
                        <span>{rec.name}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400 tabular-nums">
                        {rec.submittedAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
