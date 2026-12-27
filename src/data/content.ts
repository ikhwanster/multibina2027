import type { DivisionId, LocalizedText, ServiceItem } from '../types/catalog';

export const HERO_IMAGE = '/src/assets/images/hero_materials_lab_1798322242314.jpg';

export const WHATSAPP_NUMBER = '6281213064123';

export const COMPANY_INFO = {
  brandShort: 'Multibina',
  legalName: 'PT. Multibina Teknika Utama',
  founded: '1997',
  address: 'Ruko Crystal Lane No. 9, Jl. Bhayangkara, Kec. Serpong Utara, Kota Tangerang Selatan, Banten, Indonesia',
  phones: ['(+62) 21-5011-0657', '(+62) 21-5011-8902'],
  whatsappDisplay: '+62 812-1306-4123',
  emails: ['sales@multibina.co.id', 'info@multibina.co.id'],
  catalogPortal: 'multibinalab.com',
  ecatalogSource: 'multibina-ecatalog.netlify.app',
  website: 'multibina.com',
  hours: {
    id: 'Senin – Jumat, 08:30 – 17:00 WIB',
    en: 'Monday – Friday, 08:30 – 17:00 WIB',
  },
};

export const COUNTRY_LABELS: Record<string, string> = {
  IDN: 'Indonesia',
  CHN: 'China',
  USA: 'Amerika Serikat',
  TUR: 'Turki',
  FRA: 'Prancis',
  DEU: 'Jerman',
  JPN: 'Jepang',
  GBR: 'Inggris',
  ITA: 'Italia',
  CHE: 'Swiss',
  CAN: 'Kanada',
  SGP: 'Singapura',
  KOR: 'Korea Selatan',
  TWN: 'Taiwan',
  IND: 'India',
  NZL: 'Selandia Baru',
  HKG: 'Hong Kong',
};

export function formatIdr(value: number, lang: Lang = 'id'): string {
  if (!value || value < 10) {
    return lang === 'id' ? 'Hubungi Kami' : 'Contact Us';
  }
  return `Rp ${Math.round(value).toLocaleString('id-ID')}`;
}

export function formatWeight(kg: number): string {
  if (!kg || kg <= 0) return '—';
  return `${kg.toLocaleString('id-ID')} kg`;
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

import type { Lang } from '../types/catalog';

export const DIVISIONS: { id: DivisionId; label: LocalizedText }[] = [
  { id: 'all', label: { id: 'Semua Divisi', en: 'All Divisions' } },
  { id: 'civil', label: { id: 'Teknik Sipil & Geologi', en: 'Civil & Geology' } },
  { id: 'didactic', label: { id: 'Didactic & Trainer', en: 'Didactic & Trainers' } },
  { id: 'scientific', label: { id: 'Ilmiah & Lab', en: 'Scientific & Lab' } },
  { id: 'environment', label: { id: 'Lingkungan & Survei', en: 'Environment & Survey' } },
  { id: 'industrial', label: { id: 'Industri & Lainnya', en: 'Industrial & Other' } },
];

export const STATS: { value: string; label: LocalizedText }[] = [
  { value: '1997', label: { id: 'Tahun Berdiri', en: 'Established' } },
  { value: '660', label: { id: 'Total Produk E-Katalog', en: 'Catalog Products' } },
  { value: '437', label: { id: 'Produk Impor', en: 'Imported Units' } },
  { value: '223', label: { id: 'Produk Lokal', en: 'Local Units' } },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    id: 'calibration',
    title: { id: 'Kalibrasi Berkala', en: 'Periodic Calibration' },
    summary: {
      id: 'Verifikasi dan penyesuaian instrumen ukur sesuai standar pengujian konstruksi serta laboratorium agar hasil tetap presisi dan dapat diaudit.',
      en: 'Verification and adjustment of measuring instruments against construction and laboratory testing standards for traceable, audit-ready results.',
    },
    deliverables: [
      { id: 'Sertifikat kalibrasi terdokumentasi', en: 'Documented calibration certificates' },
      { id: 'Kalibrasi di tempat atau bengkel', en: 'On-site or workshop calibration' },
      { id: 'Jadwal pengingat berkala tahunan', en: 'Annual preventive reminder schedule' },
    ],
    turnaround: { id: 'Estimasi 5–10 hari kerja', en: 'Est. 5–10 business days' },
  },
  {
    index: '02.',
    id: 'recondition',
    title: { id: 'Rekondisi Mesin Uji', en: 'Equipment Reconditioning' },
    summary: {
      id: 'Pemulihan performa mekanis dan hidrolik pada peralatan uji beban, tanah, serta beton guna memperpanjang masa pakai dengan biaya efisien.',
      en: 'Mechanical and hydraulic restoration of load frames, soil, and concrete testing apparatus to extend service life cost-effectively.',
    },
    deliverables: [
      { id: 'Inspeksi menyeluruh & daftar suku cadang', en: 'Full diagnostic inspection & parts list' },
      { id: 'Penggantian seal, sensor, dan katup', en: 'Seal, sensor, and valve replacement' },
      { id: 'Uji beban ulang pasca rekondisi', en: 'Post-recondition load verification' },
    ],
    turnaround: { id: 'Estimasi 2–4 minggu', en: 'Est. 2–4 weeks' },
  },
  {
    index: '03.',
    id: 'retrofit',
    title: { id: 'Retrofit & Modernisasi', en: 'Retrofit & Modernization' },
    summary: {
      id: 'Peningkatan mesin uji analog atau generasi lama ke sistem pembacaan digital, akuisisi data otomatis, dan kontrol berbasis komputer.',
      en: 'Upgrading analog or legacy testing machines with digital readouts, automated data acquisition, and PC-based control modules.',
    },
    deliverables: [
      { id: 'Konversi dial gauge ke load cell digital', en: 'Analog dial to digital load cell conversion' },
      { id: 'Integrasi perangkat lunak laporan uji', en: 'Test-report software integration' },
      { id: 'Pelatihan ulang operator laboratorium', en: 'Laboratory operator retraining' },
    ],
    turnaround: { id: 'Sesuai ruang lingkup unit', en: 'Scoped per instrument' },
  },
  {
    index: '04.',
    id: 'commissioning',
    title: { id: 'Instalasi & Pelatihan', en: 'Installation & Training' },
    summary: {
      id: 'Pemasangan, komisioning awal, verifikasi fungsi, serta pelatihan penggunaan standar untuk tim teknisi universitas, instansi, dan kontraktor.',
      en: 'Complete on-site setup, commissioning, functional verification, and standardized operator training for academic, government, and contractor teams.',
    },
    deliverables: [
      { id: 'Tata letak & verifikasi kelistrikan', en: 'Placement & electrical readiness check' },
      { id: 'Uji coba sampel material pertama', en: 'First-sample validation test run' },
      { id: 'Modul SOP pengoperasian dasar', en: 'Core operating SOP handouts' },
    ],
    turnaround: { id: 'Terjadwal bersama pengiriman', en: 'Scheduled with delivery' },
  },
];

export const LIFECYCLE_STEPS: { step: string; title: LocalizedText; desc: LocalizedText }[] = [
  {
    step: '01',
    title: { id: 'Konsultasi', en: 'Consultation' },
    desc: { id: 'Pemetaan standar uji & spesifikasi', en: 'Standard & spec scoping' },
  },
  {
    step: '02',
    title: { id: 'Pengadaan', en: 'Supply & Delivery' },
    desc: { id: 'Impor resmi & logistik lokasi', en: 'Authorized import & delivery' },
  },
  {
    step: '03',
    title: { id: 'Instalasi', en: 'Commissioning' },
    desc: { id: 'Pemasangan & verifikasi awal', en: 'Setup & initial verification' },
  },
  {
    step: '04',
    title: { id: 'Kalibrasi', en: 'Maintenance' },
    desc: { id: 'Perawatan & kalibrasi berkala', en: 'Preventive care & calibration' },
  },
  {
    step: '05',
    title: { id: 'Pelatihan', en: 'Training' },
    desc: { id: 'Pendampingan teknis operator', en: 'Hands-on operator briefing' },
  },
];

export const PRINCIPAL_COUNTRIES = [
  { country: { id: 'Indonesia', en: 'Indonesia' }, focus: { id: 'Didactic, Trainer Otomotif & Uji Lokal', en: 'Didactic, Automotive & Local Test Rigs' }, note: '274 produk terdaftar' },
  { country: { id: 'Amerika Serikat', en: 'United States' }, focus: { id: 'Pengujian Tanah & Konstruksi', en: 'Soil & Construction Testing' }, note: '101 produk · Humboldt Mfg.' },
  { country: { id: 'Turki', en: 'Turkey' }, focus: { id: 'Mesin Uji Beton, Aspal & Agregat', en: 'Concrete, Asphalt & Aggregate' }, note: '85 produk · Utest' },
  { country: { id: 'China', en: 'China' }, focus: { id: 'Instrumen Lab, PCR & Industri', en: 'Lab, PCR & Industrial Units' }, note: '130 produk terdaftar' },
  { country: { id: 'Prancis & Eropa', en: 'France & Europe' }, focus: { id: 'Fluida, Viscometer & Didactic', en: 'Fluid Mechanics & Didactic' }, note: '56 produk (FRA/DEU/GBR/ITA)' },
  { country: { id: 'Jepang & Asia', en: 'Japan & Asia' }, focus: { id: 'Optik & Instrumentasi Presisi', en: 'Optics & Precision Metrology' }, note: 'JPN / KOR / SGP / TWN' },
];

export const CLIENT_SEGMENTS: { title: LocalizedText; desc: LocalizedText }[] = [
  {
    title: { id: 'Universitas & Politeknik', en: 'Universities & Polytechnics' },
    desc: {
      id: 'Pengadaan peralatan praktikum teknik sipil, geologi, kimia, fisika, serta kit pembelajaran vokasi untuk fakultas teknik di seluruh Indonesia.',
      en: 'Laboratory apparatus for civil engineering, geology, chemistry, physics, and vocational training kits across Indonesian higher education.',
    },
  },
  {
    title: { id: 'Instansi Pemerintah & Balai Uji', en: 'Government Agencies & Public Works' },
    desc: {
      id: 'Dukungan spesifikasi teknis dan kesiapan dokumen pengadaan untuk balai pengujian infrastruktur, kementerian teknis, serta lembaga riset.',
      en: 'Technical specification alignment and procurement readiness for public works testing centers, ministries, and research bodies.',
    },
  },
  {
    title: { id: 'Kontraktor & Konsultan Konstruksi', en: 'Contractors & Engineering Consultants' },
    desc: {
      id: 'Peralatan laboratorium lapangan dan pusat untuk pengendalian mutu tanah, beton, aspal, serta agregat pada proyek jalan, jembatan, dan gedung.',
      en: 'Field and central laboratory rigs supporting QA/QC for soil, concrete, asphalt, and aggregates on infrastructure projects.',
    },
  },
  {
    title: { id: 'Industri & Laboratorium Swasta', en: 'Industrial & Private Laboratories' },
    desc: {
      id: 'Solusi instrumen analitik, pemantauan lingkungan, perlengkapan QC produksi, serta layanan kalibrasi dan rekondisi terjadwal.',
      en: 'Analytical balances, environmental monitors, production QC tools, plus scheduled calibration and reconditioning programs.',
    },
  },
];
