import { useState } from 'react';
import { Building2, Download, FileText, Globe2, ShieldCheck, Users } from 'lucide-react';
import {
  CLIENT_SEGMENTS,
  COMPANY_INFO,
  COMPANY_LEGALITY,
  COMPANY_MANAGEMENT,
  COMPANY_PROFILE_PDF_URL,
  FEATURED_INDUSTRIES,
  FEATURED_UNIVERSITIES,
  OFFICIAL_PRINCIPALS,
  PRINCIPAL_COUNTRIES,
} from '../data/content';
import type { Lang } from '../types/catalog';

interface CompanyProfileSectionProps {
  lang: Lang;
}

type ProfileTab = 'overview' | 'legality' | 'principals' | 'clients';

export function CompanyProfileSection({ lang }: CompanyProfileSectionProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');

  const tabs: { id: ProfileTab; label: string; icon: typeof Building2 }[] = [
    {
      id: 'overview',
      label: lang === 'id' ? 'Manajemen & Fasilitas' : 'Leadership & Facilities',
      icon: Building2,
    },
    {
      id: 'legality',
      label: lang === 'id' ? 'Legalitas Perusahaan' : 'Company Legality',
      icon: ShieldCheck,
    },
    {
      id: 'principals',
      label: lang === 'id' ? `Prinsipal & Mitra (${OFFICIAL_PRINCIPALS.length})` : `Partners (${OFFICIAL_PRINCIPALS.length})`,
      icon: Globe2,
    },
    {
      id: 'clients',
      label: lang === 'id' ? 'Klien & Institusi' : 'Clients & Universities',
      icon: Users,
    },
  ];

  return (
    <section id="profil" className="bg-white py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {lang === 'id' ? 'Profil Perusahaan' : 'Company Profile'}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              {lang === 'id'
                ? 'Mitra teknis laboratorium & konstruksi sejak 1986'
                : 'Technical laboratory & construction partner since 1986'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {lang === 'id'
                ? 'PT. Multibina Teknika Utama bergerak di bidang perdagangan dan distribusi peralatan ilmiah, laboratorium teknik sipil, alat pengujian material, laboratorium umum, pemantauan lingkungan, kesehatan, serta peralatan teknis lainnya. Sebagai agen dan distributor resmi dari berbagai prinsipal di Inggris, Amerika Serikat, Jepang, Jerman, dan Italia, setiap unit dipilih untuk ketahanan jangka panjang dengan dukungan purna jual terjamin.'
                : 'PT. Multibina Teknika Utama is a trading company for scientific equipment, civil engineering laboratory equipment, testing apparatus, general laboratory, environmental, health, and other technical instruments. As an appointed agent and distributor for manufacturers across the UK, USA, Japan, Germany, and Italy, every unit is selectively evaluated for quality and reliable after-sales support.'}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                ISO 9001:2008
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>
                {lang === 'id' ? 'Berdiri Maret 1986 (Pembaruan April 2024)' : 'Est. March 1986 (Renewed Apr 2024)'}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY_PROFILE_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'id' ? 'Lihat Company Profile (PDF)' : 'View Company Profile (PDF)'}</span>
              </a>
              <a
                href={COMPANY_PROFILE_PDF_URL}
                download="Company_Profile_PT_Multibina_Teknika_Utama_2026.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'id' ? 'Unduh PDF' : 'Download'}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-xs font-semibold tracking-wide text-slate-900">
              {lang === 'id'
                ? 'Sumber Produk & Negara Asal E-Katalog'
                : 'Catalog Sourcing & Origin Breakdown'}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2">
              {PRINCIPAL_COUNTRIES.map((item) => (
                <div key={item.country.en} className="bg-white p-4 sm:p-5">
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

        {/* Tabbed Official Profile Details */}
        <div className="mt-12 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12">
          <div
            className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto border-b border-slate-200 px-4 sm:mx-0 sm:gap-2 sm:px-0"
            role="tablist"
            aria-label={lang === 'id' ? 'Rincian Profil Perusahaan' : 'Company Profile Details'}
          >
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap sm:px-4 sm:text-sm ${
                    active
                      ? 'border-[#1D4ED8] text-[#1D4ED8]'
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 sm:mt-8">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-900">
                    {lang === 'id' ? 'Susunan Manajemen' : 'Company Leadership'}
                  </h3>
                  <dl className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                    {COMPANY_MANAGEMENT.map((item) => (
                      <div
                        key={item.role.en}
                        className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <dt className="text-xs font-medium text-slate-500 sm:text-sm">
                          {item.role[lang]}
                        </dt>
                        <dd className="text-sm font-medium text-slate-900 sm:text-right">
                          {item.names.map((n) => (
                            <span key={n} className="block">
                              {n}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-900">
                    {lang === 'id' ? 'Kantor & Fasilitas Workshop' : 'Offices & Workshop'}
                  </h3>
                  <dl className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-slate-500">
                        {lang === 'id' ? 'Kantor Pusat' : 'Head Office'}
                      </dt>
                      <dd className="mt-1 text-sm text-slate-900 leading-relaxed">
                        {COMPANY_INFO.address}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-slate-500">
                        {lang === 'id' ? 'Workshop & Layanan Purna Jual' : 'Workshop & After-Sales Facility'}
                      </dt>
                      <dd className="mt-1 text-sm text-slate-900 leading-relaxed">
                        {lang === 'id'
                          ? 'Padalarang, Jawa Barat — mendukung kalibrasi, rekondisi, serta perbaikan bergaransi untuk seluruh produk impor dan lokal.'
                          : 'Padalarang, West Java — supporting calibration, reconditioning, and warranty repairs for imported and local equipment.'}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-slate-500">
                        {lang === 'id' ? 'Domisili Terdaftar' : 'Registered Office'}
                      </dt>
                      <dd className="mt-1 text-sm text-slate-900">
                        Jakarta, Indonesia
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}

            {activeTab === 'legality' && (
              <div>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {lang === 'id'
                    ? 'Ringkasan dokumen perizinan dan legalitas resmi PT. Multi Bina Teknika Utama yang terdaftar untuk mendukung kebutuhan tender pemerintah, universitas, maupun korporasi.'
                    : 'Summary of official registration and business licenses held by PT. Multi Bina Teknika Utama supporting government, academic, and corporate procurement.'}
                </p>
                <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                  <dl className="divide-y divide-slate-200 bg-white">
                    {COMPANY_LEGALITY.map((item) => (
                      <div
                        key={item.label.en}
                        className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-5 sm:py-3.5"
                      >
                        <dt className="text-xs font-medium text-slate-500 sm:col-span-5 sm:text-sm">
                          {item.label[lang]}
                        </dt>
                        <dd className="sm:col-span-7">
                          <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums sm:text-sm">
                            {item.value}
                          </span>
                          {item.note && (
                            <span className="mt-0.5 block text-[11px] text-slate-500 sm:text-xs">
                              {item.note[lang]}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            )}

            {activeTab === 'principals' && (
              <div>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {lang === 'id'
                    ? 'Jaringan prinsipal dan mitra manufaktur internasional yang diwakili PT. Multibina Teknika Utama di Indonesia.'
                    : 'International manufacturers and technology principals represented by PT. Multibina Teknika Utama in Indonesia.'}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-4">
                  {OFFICIAL_PRINCIPALS.map((partner) => (
                    <div key={partner.name} className="bg-white p-3.5 sm:p-4">
                      <p className="font-display text-sm font-semibold text-slate-900">
                        {partner.name}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600 sm:text-xs">
                        {partner.focus[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'clients' && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-900">
                    {lang === 'id'
                      ? 'Perguruan Tinggi & Politeknik'
                      : 'Colleges & Universities'}
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 border-t border-slate-200 pt-4 text-xs text-slate-700 sm:grid-cols-2 sm:text-[13px]">
                    {FEATURED_UNIVERSITIES.map((uni) => (
                      <li key={uni} className="leading-snug">
                        {uni}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-900">
                    {lang === 'id'
                      ? 'Industri, Kontraktor & Lembaga Riset'
                      : 'Industries, Contractors & Research Agencies'}
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 border-t border-slate-200 pt-4 text-xs text-slate-700 sm:grid-cols-2 sm:text-[13px]">
                    {FEATURED_INDUSTRIES.map((org) => (
                      <li key={org} className="leading-snug">
                        {org}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12">
          <h3 className="text-xs font-semibold tracking-wide text-slate-900">
            {lang === 'id' ? 'Segmen Pengguna & Institusi' : 'Sectors We Serve'}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {CLIENT_SEGMENTS.map((seg, idx) => (
              <div
                key={seg.title.en}
                className="flex flex-col rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 transition-colors duration-150 hover:border-slate-300 hover:bg-white sm:p-6"
              >
                <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                  0{idx + 1}.
                </p>
                <h4 className="mt-2 font-display text-base font-semibold text-slate-900">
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
  );
}
