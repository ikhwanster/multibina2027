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

export const COMPANY_PROFILE_PDF_URL =
  '/assets/aistudio/Company_Profile_PT._Multi_Bina__2026__UPDATED__c5aad9b7.pdf';

export const COMPANY_MANAGEMENT: { role: LocalizedText; names: string[] }[] = [
  {
    role: { id: 'Komisaris', en: 'Commissioners' },
    names: ['Mr. M Isnan Pawennei', 'Mrs. Nadhila Khairina'],
  },
  {
    role: { id: 'Direktur Utama', en: 'Managing Director' },
    names: ['Mrs. Wida Widiastuti'],
  },
  {
    role: { id: 'Direktur', en: 'Director' },
    names: ['Mr. Abu Tholib'],
  },
];

export const COMPANY_LEGALITY: { label: LocalizedText; value: string; note?: LocalizedText }[] = [
  {
    label: { id: 'Nama Badan Hukum', en: 'Legal Entity Name' },
    value: 'PT. Multi Bina Teknika Utama',
  },
  {
    label: { id: 'NIB (Perizinan Berusaha)', en: 'Business Identification No. (NIB)' },
    value: '9120300291239',
    note: { id: 'OSS Berbasis Risiko · Perubahan ke-7 (1 Des 2022)', en: 'Risk-Based OSS · Rev. 7 (Dec 1, 2022)' },
  },
  {
    label: { id: 'KBLI Terdaftar', en: 'Registered Business Codes (KBLI)' },
    value: '46691 · 46599 · 46652',
    note: {
      id: 'Alat laboratorium, mesin & perlengkapan besar, produk agrokimia',
      en: 'Laboratory equipment, machinery & supplies, agrochemical products',
    },
  },
  {
    label: { id: 'NPWP', en: 'Tax ID (NPWP)' },
    value: '01.955.056.5-028.000',
  },
  {
    label: { id: 'SK Pengukuhan PKP', en: 'VAT Registration (PKP)' },
    value: 'PEM-01876/WPJ.06/KP.0203/2009',
  },
  {
    label: { id: 'SIUP', en: 'Trading License (SIUP)' },
    value: '503/000223-BP2T/30-08/PM/III/2015',
  },
  {
    label: { id: 'TDP', en: 'Company Registration (TDP)' },
    value: '30.08.1.46.07942',
  },
  {
    label: { id: 'API-U', en: 'General Importer License (API-U)' },
    value: '280802382-P',
    note: { id: 'Ref. sebelumnya: 090206415-P', en: 'Previous ref.: 090206415-P' },
  },
  {
    label: { id: 'NPIK', en: 'Special Importer ID (NPIK)' },
    value: '1.31.73.07.06066/DAGLU/X/2006',
  },
  {
    label: { id: 'Akta & SK Menkumham Terbaru', en: 'Latest Deed & Ministry Decree' },
    value: 'AHU-AH.01.09-0147843 (2024)',
    note: { id: 'Notaris Chairul Anam Abdullah, SH., M.Kn. · 17 April 2024', en: 'Notary Chairul Anam Abdullah, SH., M.Kn. · Apr 17, 2024' },
  },
];

export const OFFICIAL_PRINCIPALS: { name: string; focus: LocalizedText }[] = [
  { name: 'HUMBOLDT', focus: { id: 'Uji tanah, beton, aspal & agregat (USA)', en: 'Soil, concrete, asphalt & aggregate (USA)' } },
  { name: 'GCTS Testing Systems', focus: { id: 'Sistem uji geoteknik terkomputerisasi', en: 'Computer-controlled geotechnical testing' } },
  { name: 'WANCE', focus: { id: 'Mesin uji tarik, impact & fatigue (UTM)', en: 'Universal, impact & fatigue testing machines' } },
  { name: 'FORM+TEST', focus: { id: 'Mesin uji tekan & lentur presisi tinggi', en: 'High-precision compression & flexure rigs' } },
  { name: 'UTS (Unit Test)', focus: { id: 'Mesin uji tekan beton & aksesori', en: 'Concrete compression machines & accessories' } },
  { name: 'IRD', focus: { id: 'Sistem lalu lintas, jembatan & WIM', en: 'Traffic enforcement, bridge & WIM systems' } },
  { name: 'PipeHawk plc', focus: { id: 'Ground Probing Radar (GPR) & utilitas', en: 'Ground Probing Radar (GPR) & utility detection' } },
  { name: 'PTI', focus: { id: 'Peralatan uji laboratorium aspal & agregat', en: 'Hot-mix asphalt & aggregate lab equipment' } },
  { name: 'Gouda Geo-Equipment', focus: { id: 'Investigasi geoteknik, CPT/CPTU & SPT', en: 'Geotechnical CPT/CPTU & SPT rigs' } },
  { name: 'PaveTesting', focus: { id: 'Pengujian perkerasan & permukaan jalan', en: 'Pavement & road surface testing (FWD)' } },
  { name: 'Phase II', focus: { id: 'Metrologi & pengujian kekerasan material', en: 'Metrology & material hardness testing' } },
  { name: 'PeakTech', focus: { id: 'Alat ukur listrik, lingkungan & lab', en: 'Electrical, environmental & lab meters' } },
  { name: 'MAURER', focus: { id: 'Termometer inframerah & pirometer', en: 'Infrared thermometers & pyrometers' } },
  { name: 'Columbia Weather', focus: { id: 'Stasiun cuaca otomatis & pemantauan', en: 'Automated weather monitoring stations' } },
  { name: 'OMEGA', focus: { id: 'Sensor suhu, tekanan, aliran & akuisisi data', en: 'Process sensors & data acquisition' } },
  { name: 'Forestry Suppliers', focus: { id: 'Peralatan kehutanan, survei & lingkungan', en: 'Forestry, surveying & field supplies' } },
  { name: 'ZETA', focus: { id: 'Metrologi optik otomatis & profilometri 3D', en: 'Automated optical metrology & 3D profiling' } },
  { name: 'POWTEK', focus: { id: 'Motor vibrator elektrik industri', en: 'Industrial rotary electric vibrators' } },
  { name: 'WINTERSTEIGER', focus: { id: 'Mesin riset benih & pertanian presisi', en: 'Seed research & field trial machinery' } },
  { name: 'Westrup', focus: { id: 'Mesin pembersih & pemilah biji-bijian', en: 'Seed & grain cleaning/separation systems' } },
  { name: 'DIDATEC', focus: { id: 'Perangkat praktikum & trainer vokasi', en: 'Technical education & didactic trainers' } },
  { name: 'FASEP', focus: { id: 'Peralatan spooring & balancing otomotif', en: 'Automotive wheel aligner & balancer' } },
  { name: 'UGT', focus: { id: 'Instrumen hidrologi tanah & lysimeter', en: 'Soil hydrology & lysimeter technology' } },
  { name: 'bbe Moldaenke', focus: { id: 'Instrumentasi biofisika & pemantauan air', en: 'Biophysical & water quality monitoring' } },
];

export const FEATURED_UNIVERSITIES: string[] = [
  'Universitas Indonesia (UI)',
  'Institut Pertanian Bogor (IPB)',
  'Universitas Gadjah Mada (UGM)',
  'Institut Teknologi Sepuluh Nopember (ITS)',
  'Universitas Diponegoro (Undip)',
  'Universitas Padjadjaran (Unpad)',
  'Universitas Brawijaya',
  'Universitas Hasanuddin',
  'Universitas Sumatera Utara (USU)',
  'Universitas Andalas',
  'Universitas Sriwijaya',
  'Universitas Sebelas Maret (UNS)',
  'Universitas Negeri Yogyakarta (UNY)',
  'Universitas Negeri Surabaya (UNESA)',
  'Universitas Negeri Semarang',
  'Universitas Jember',
  'Universitas Sam Ratulangi',
  'Universitas Syiah Kuala',
  'Universitas Riau & Jambi',
  'Universitas Pattimura & Tadulako',
  'Politeknik Manufaktur Bandung',
  'Politeknik Negeri Bandung (Polban)',
  'Politeknik Negeri Jakarta (PNJ)',
  'Politeknik Negeri Semarang & Sriwijaya',
  'Politeknik Perkapalan Negeri Surabaya',
  'Politeknik Elektronika Negeri',
];

export const FEATURED_INDUSTRIES: string[] = [
  'PT. Adhi Karya',
  'PT. Wijaya Karya & Wika Beton',
  'PT. Rekayasa Industri',
  'PT. Petrosea',
  'PT. Indocement Tunggal Prakarsa',
  'PT. Semen Gresik (Persero) Tbk',
  'PT. Semen Padang & Semen Tonasa',
  'PT. Semen Cibinong & Andalas',
  'PT. Pupuk Sriwidjaja',
  'PT. United Tractors',
  'PT. Tripatra & PT. Truba Jurong',
  'PT. Virama Karya & PT. Yodya Karya',
  'PT. Bechtel Indonesia',
  'Kajima Corporation & Obayashi Jaya Yala',
  'Chiyoda International Indonesia',
  'Hyundai Engineering',
  'PT. Pamapersada Nusantara',
  'PT. Elnusa & PT. Wasco',
  'PT. Bukaka Teknik Utama',
  'PT. Jaya Konstruksi & Jaya Readymix',
  'PT. Conbloc Indonesia & RMC Readymix',
  'PT. Sika Nusa Pratama',
  'PT. Hume Concrete Indonesia',
  'PT. Fajar Gemilang Semesta',
  'PT. Indonesia Pondasi & Pondasi Kiscon',
  'Thies Contractors Indonesia',
];

