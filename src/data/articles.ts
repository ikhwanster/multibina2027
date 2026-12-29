import type { LocalizedText } from '../types/catalog';

export interface ProductArticle {
  productNo: number;
  slug: string;
  readTimeMinutes: number;
  headline: LocalizedText;
  lead: LocalizedText;
  overview: LocalizedText[];
  functions: LocalizedText[];
  advantages: { title: LocalizedText; desc: LocalizedText }[];
  applications: LocalizedText[];
  highlights: { label: LocalizedText; value: string }[];
}

export const PRODUCT_ARTICLES: ProductArticle[] = [
  {
    productNo: 1,
    slug: 'utc-5737-fpr-automatic-compression-testing-machine',
    readTimeMinutes: 4,
    headline: {
      id: 'Mengenal UTC-5737.FPR: Mesin Uji Kuat Tekan Beton Otomatis 3000 kN',
      en: 'UTC-5737.FPR Guide: 3000 kN Automatic Concrete Compression Testing Machine',
    },
    lead: {
      id: 'Mesin uji tekan berkapasitas besar berstandar EN 12390-3 dengan rangka dinding las yang kaku dan kontrol otomatis untuk pengujian kubus serta silinder beton berpresisi tinggi.',
      en: 'A heavy-duty EN 12390-3 compliant compression frame with welded steel walls and automatic control for high-precision concrete cube and cylinder testing.',
    },
    overview: [
      {
        id: 'Automatic Compression Testing Machine UTC-5737.FPR dirancang untuk laboratorium teknik sipil, pusat uji material konstruksi, dan fasilitas pengendalian mutu beton yang membutuhkan kapasitas uji hingga 3000 kN. Struktur rangka berdinding las (welded walls) memastikan kekakuan maksimal saat beban tekan mendekati kapasitas puncak sehingga hasil pembacaan tetap akurat dan stabil.',
        en: 'The UTC-5737.FPR Automatic Compression Testing Machine is engineered for civil engineering laboratories, construction materials centers, and concrete QA/QC facilities requiring up to 3000 kN capacity. Its welded steel wall frame delivers superior rigidity under peak axial load, preserving measurement stability and accuracy.',
      },
      {
        id: 'Dilengkapi unit kontrol otomatis LPI dengan layar sentuh/LCD, operator dapat mengatur laju pembebanan secara otomatis sesuai standar EN 12390-3 tanpa perlu mengontrol katup secara manual. Jarak bebas vertikal 340 mm dan lebar horizontal 370 mm memberikan ruang kerja yang lega untuk berbagai ukuran benda uji standar.',
        en: 'Equipped with an automated LPI LCD/touchscreen control unit, operators can run standardized loading rates compliant with EN 12390-3 without manual valve adjustment. A 340 mm vertical clearance and 370 mm horizontal clearance accommodate standard cube and cylinder specimens comfortably.',
      },
    ],
    functions: [
      {
        id: 'Menguji kuat tekan (compressive strength) benda uji silinder beton dan kubus beton secara presisi.',
        en: 'Determines the compressive strength of standard concrete cylinders and cubes with traceable precision.',
      },
      {
        id: 'Melakukan pembebanan otomatis dengan laju tekan konstan guna meminimalkan kesalahan manusia.',
        en: 'Executes automated, constant-rate loading cycles to minimize operator variance.',
      },
      {
        id: 'Memverifikasi mutu campuran beton pada tahap perencanaan mix design maupun penerimaan pekerjaan konstruksi.',
        en: 'Verifies concrete mix quality during mix-design development and site acceptance testing.',
      },
      {
        id: 'Menghasilkan data beban puncak dan hasil pengujian yang siap dicatat untuk pelaporan mutu.',
        en: 'Captures peak load readings and test outcomes ready for structured QA/QC reporting.',
      },
    ],
    advantages: [
      {
        title: { id: 'Akurasi Kelas 1 (Class 1)', en: 'Class 1 Accuracy' },
        desc: {
          id: 'Tingkat akurasi pembacaan tinggi mulai dari 10% kapasitas maksimum untuk pengujian beton mutu normal hingga mutu tinggi.',
          en: 'High measurement accuracy starting from 10% of full capacity for normal through high-strength concrete.',
        },
      },
      {
        title: { id: 'Rangka Welded Walls Ekstra Kaku', en: 'Rigid Welded-Wall Frame' },
        desc: {
          id: 'Konstruksi rangka baja las mengurangi defleksi saat pengujian beban berat serta memperpanjang umur pakai mesin.',
          en: 'Welded steel walls minimize frame deflection under high loads and extend service durability.',
        },
      },
      {
        title: { id: 'Kontrol Otomatis LPI', en: 'LPI Automatic Control' },
        desc: {
          id: 'Antarmuka layar sentuh memudahkan pengaturan parameter uji dan mempercepat siklus pengujian harian.',
          en: 'Intuitive digital interface simplifies test setup and speeds up daily laboratory throughput.',
        },
      },
      {
        title: { id: 'Plat Tekan Diameter 300 mm', en: '300 mm Compression Platens' },
        desc: {
          id: 'Mendukung variasi dimensi benda uji kubus maupun silinder beton dengan langkah piston (stroke) 50 mm.',
          en: 'Accommodates multiple cube and cylinder sizes with a 50 mm hydraulic piston stroke.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium teknik sipil universitas dan politeknik', en: 'University and polytechnic civil engineering labs' },
      { id: 'Batching plant dan produsen beton pracetak (precast)', en: 'Ready-mix batching plants and precast manufacturers' },
      { id: 'Balai pengujian konstruksi dan konsultan pengawas', en: 'Public works testing centers and supervising consultants' },
      { id: 'Proyek infrastruktur jalan tol, jembatan, dan gedung bertingkat', en: 'Highway, bridge, and high-rise infrastructure projects' },
    ],
    highlights: [
      { label: { id: 'Kapasitas Maks.', en: 'Max Capacity' }, value: '3000 kN' },
      { label: { id: 'Kelas Akurasi', en: 'Accuracy Class' }, value: 'Class 1' },
      { label: { id: 'Standar Uji', en: 'Standard' }, value: 'EN 12390-3' },
    ],
  },
  {
    productNo: 2,
    slug: 'mb-0002-uv-transilluminator-gep-uv1',
    readTimeMinutes: 3,
    headline: {
      id: 'UV Transilluminator GEP-UV1: Visualisasi Gel DNA/RNA yang Tajam & Aman',
      en: 'UV Transilluminator GEP-UV1: Sharp & Safe DNA/RNA Gel Visualization',
    },
    lead: {
      id: 'Sumber pencahayaan ultraviolet 302 nm berarea luas 200 × 200 mm dengan kaca pelindung oranye anti-UV untuk analisis elektroforesis gel di laboratorium biologi molekuler.',
      en: 'A 302 nm ultraviolet transilluminator featuring a 200 × 200 mm viewing window and orange UV-blocking shield for molecular biology gel inspection.',
    },
    overview: [
      {
        id: 'UV Transilluminator GEP-UV1 dirancang untuk memberikan iluminasi sinar ultraviolet (UV) yang merata dari bagian bawah gel agarosa maupun poliakrilamida. Dengan panjang gelombang 302 nm (Medium Wave), pita DNA atau RNA yang telah diwarnai pewarna fluoresen akan tampak jelas untuk diamati maupun didokumentasikan.',
        en: 'The GEP-UV1 UV Transilluminator delivers uniform bottom-up ultraviolet illumination for agarose and polyacrylamide gels. Operating at 302 nm (medium wave), fluorescently stained DNA and RNA bands appear crisp for direct inspection and photography.',
      },
      {
        id: 'Kombinasi enam tabung lampu UV 8 Watt dan filter kaca dengan transmisi tinggi (high-transmittance UV filter) menghasilkan distribusi cahaya yang merata di seluruh permukaan kaca 200 × 200 mm. Pelindung kaca akrilik/oranye anti-UV menjaga keselamatan mata dan wajah peneliti selama pengamatan.',
        en: 'Six 8 W UV tubes paired with a high-transmittance UV filter distribute light evenly across the 200 × 200 mm glass surface. An integrated orange UV-protective cover shields laboratory staff during observation.',
      },
    ],
    functions: [
      {
        id: 'Menampilkan dan memeriksa pita asam nukleat (DNA/RNA) hasil pemisahan elektroforesis.',
        en: 'Visualizes and inspects DNA/RNA bands separated by gel electrophoresis.',
      },
      {
        id: 'Membantu proses pemotongan pita gel (gel cutting/extraction) dengan lebih presisi.',
        en: 'Assists precise band excision during gel extraction workflows.',
      },
      {
        id: 'Mendukung dokumentasi visual hasil praktikum maupun riset bioteknologi.',
        en: 'Supports visual documentation for teaching labs and biotechnology research.',
      },
    ],
    advantages: [
      {
        title: { id: 'Iluminasi UV Merata 302 nm', en: 'Uniform 302 nm Illumination' },
        desc: {
          id: 'Enam tabung lampu UV 8 W memastikan pencahayaan konsisten di seluruh bidang filter tanpa titik gelap.',
          en: 'Six 8 W UV lamps deliver consistent illumination across the entire filter window.',
        },
      },
      {
        title: { id: 'Filter Transmisi Tinggi Tahan Lama', en: 'Durable High-Transmittance Filter' },
        desc: {
          id: 'Mengoptimalkan kontras pita fluoresen sekaligus mengurangi cahaya tampak latar belakang.',
          en: 'Enhances band contrast while suppressing distracting background visible light.',
        },
      },
      {
        title: { id: 'Kaca Pelindung Anti-UV Oranye', en: 'Orange UV Shield' },
        desc: {
          id: 'Memberikan perlindungan langsung bagi operator saat memeriksa atau memotong pita gel.',
          en: 'Protects operators directly during gel inspection and manual band cutting.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium biologi molekuler dan genetika', en: 'Molecular biology and genetics laboratories' },
      { id: 'Fakultas kedokteran, farmasi, dan bioteknologi', en: 'Medical, pharmacy, and biotechnology faculties' },
      { id: 'Unit riset PCR dan diagnostik molekuler', en: 'PCR and molecular diagnostic research units' },
    ],
    highlights: [
      { label: { id: 'Panjang Gelombang', en: 'Wavelength' }, value: '302 nm' },
      { label: { id: 'Area Filter', en: 'Filter Size' }, value: '200 × 200 mm' },
      { label: { id: 'Lampu UV', en: 'UV Lamps' }, value: '8 W × 6' },
    ],
  },
  {
    productNo: 3,
    slug: 'sub03-horizontal-electrophoresis-tank-gep-hh-sub03',
    readTimeMinutes: 3,
    headline: {
      id: 'Horizontal Electrophoresis Tank GEP-HH-SUB03+: Pemisahan DNA/RNA yang Presisi',
      en: 'GEP-HH-SUB03+ Horizontal Electrophoresis Tank for Reliable DNA/RNA Separation',
    },
    lead: {
      id: 'Tangki elektroforesis horizontal berbahan polikarbonat transparan dengan elektroda platinum murni untuk hasil pemisahan asam nukleat yang tajam dan bebas korosi.',
      en: 'A transparent polycarbonate horizontal gel tank fitted with pure platinum electrodes for crisp, corrosion-resistant nucleic acid electrophoresis.',
    },
    overview: [
      {
        id: 'Horizontal Electrophoresis Tank GEP-HH-SUB03+ digunakan untuk memisahkan fragmen DNA atau RNA berdasarkan ukuran molekulnya di dalam matriks gel agarosa. Desain bodi polikarbonat transparan berketahanan tinggi memungkinkan operator memantau pergerakan pewarna penanda (loading dye) secara langsung selama proses berlangsung.',
        en: 'The GEP-HH-SUB03+ Horizontal Electrophoresis Tank separates DNA and RNA fragments by size inside an agarose gel matrix. Its high-clarity polycarbonate body lets operators monitor dye-front migration throughout the run.',
      },
      {
        id: 'Sistem ini mendukung tray gel 78 × 100 mm atau 120 × 120 mm dengan kapasitas 8 hingga 15 sumuran sampel dan volume buffer sekitar 300–450 ml. Penggunaan elektroda platinum murni menjamin konduktivitas listrik stabil serta ketahanan terhadap korosi akibat larutan buffer kimia.',
        en: 'It supports 78 × 100 mm or 120 × 120 mm gel trays holding 8 to 15 sample wells with approximately 300–450 ml buffer volume. Pure platinum electrodes ensure stable conductivity and long-term resistance to chemical corrosion.',
      },
    ],
    functions: [
      {
        id: 'Memisahkan dan mengidentifikasi fragmen DNA/RNA di dalam gel agarosa.',
        en: 'Separates and resolves DNA/RNA fragments within agarose gels.',
      },
      {
        id: 'Memverifikasi ukuran produk PCR sebelum tahap sekuensing atau analisis lanjutan.',
        en: 'Verifies PCR amplicon sizes prior to downstream analysis or sequencing.',
      },
      {
        id: 'Mendukung praktikum rutin biokimia dan biologi molekuler di kelas laboratorium.',
        en: 'Supports routine biochemistry and molecular biology teaching sessions.',
      },
    ],
    advantages: [
      {
        title: { id: 'Elektroda Platinum Murni', en: 'Pure Platinum Electrodes' },
        desc: {
          id: 'Menghasilkan medan listrik stabil sekaligus tahan terhadap oksidasi dan korosi larutan buffer.',
          en: 'Delivers consistent electric fields with superior resistance to buffer corrosion.',
        },
      },
      {
        title: { id: 'Bodi Polikarbonat Transparan', en: 'Clear Polycarbonate Body' },
        desc: {
          id: 'Tahan panas dan bahan kimia serta memudahkan inspeksi visual selama migrasi sampel.',
          en: 'Heat- and chemical-resistant body enables uninterrupted visual tracking.',
        },
      },
      {
        title: { id: 'Fleksibilitas Tray & Sisir (Comb)', en: 'Flexible Tray & Comb Setup' },
        desc: {
          id: 'Kompatibel untuk 8 hingga 15 sumuran dengan volume buffer hemat antara 300–450 ml.',
          en: 'Handles 8 to 15 wells using an economical 300–450 ml buffer volume.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium riset biologi molekuler dan mikrobiologi', en: 'Molecular biology and microbiology research labs' },
      { id: 'Program studi bioteknologi, biologi, dan pertanian', en: 'Biotechnology, biology, and agricultural departments' },
      { id: 'Pengujian identifikasi genetik dan keamanan pangan', en: 'Genetic screening and food-safety testing labs' },
    ],
    highlights: [
      { label: { id: 'Kapasitas Sampel', en: 'Well Capacity' }, value: '8 – 15 wells' },
      { label: { id: 'Volume Buffer', en: 'Buffer Volume' }, value: '300 – 450 ml' },
      { label: { id: 'Elektroda', en: 'Electrode' }, value: 'Pure Platinum' },
    ],
  },
  {
    productNo: 4,
    slug: 'mb-0004-table-top-low-speed-centrifuge-bkc-tl4b',
    readTimeMinutes: 3,
    headline: {
      id: 'Centrifuge Meja BKC-TL4B: Pemisahan Serum & Plasma Tenang dan Presisi',
      en: 'BKC-TL4B Table Top Centrifuge: Quiet & Precise Serum/Plasma Separation',
    },
    lead: {
      id: 'Sentrifus kecepatan rendah hingga 4000 rpm dengan tingkat kebisingan rendah (< 55 dB) untuk analisis kualitatif serum darah dan plasma di laboratorium klinis serta biokimia.',
      en: 'A low-speed benchtop centrifuge reaching 4000 rpm at under 55 dB noise for qualitative serum and plasma separation in clinical and biochemistry labs.',
    },
    overview: [
      {
        id: 'Table Top Low Speed Centrifuge BKC-TL4B merupakan instrumen meja kompak yang dirancang khusus untuk pemisahan komponen cairan seperti serum darah dan plasma. Dengan kecepatan maksimum 4000 rpm dan gaya sentrifugal relatif (RCF) hingga 2200 × g, alat ini memberikan hasil pemisahan yang konsisten dan aman bagi integritas sampel.',
        en: 'The BKC-TL4B Table Top Low Speed Centrifuge is a compact benchtop unit built for separating fluid components such as blood serum and plasma. Delivering up to 4000 rpm and 2200 × g RCF, it produces clean separation while preserving sample integrity.',
      },
      {
        id: 'Konsumsi daya yang hemat hanya 90 Watt, akurasi kecepatan ± 20 rpm, serta pengatur waktu 0 hingga 99 menit membuat BKC-TL4B ideal untuk penggunaan harian di rumah sakit, klinik, pusat donor darah, dan laboratorium pendidikan.',
        en: 'Drawing just 90 W with ± 20 rpm speed accuracy and a 0–99 minute timer, the BKC-TL4B suits daily workflows in hospitals, clinics, blood banks, and teaching laboratories.',
      },
    ],
    functions: [
      {
        id: 'Memisahkan serum darah, plasma, dan endapan partikel pada tabung uji 7 ml hingga 15 ml.',
        en: 'Separates blood serum, plasma, and particulates inside 7 ml to 15 ml tubes.',
      },
      {
        id: 'Mendukung preparasi sampel rutin pada analisis kualitatif biokimia dan imunologi.',
        en: 'Supports routine sample preparation for biochemistry and immunology assays.',
      },
      {
        id: 'Mengatur siklus pemutaran otomatis hingga 99 menit dengan kontrol kecepatan akurat.',
        en: 'Runs timed separation cycles up to 99 minutes with stable speed control.',
      },
    ],
    advantages: [
      {
        title: { id: 'Operasi Sangat Tenang (< 55 dB)', en: 'Quiet Operation (< 55 dB)' },
        desc: {
          id: 'Menjaga kenyamanan lingkungan kerja di ruang laboratorium padat maupun ruang klinik.',
          en: 'Maintains a comfortable noise profile in shared labs and clinical rooms.',
        },
      },
      {
        title: { id: 'Akurasi Kecepatan ± 20 rpm', en: '± 20 rpm Speed Accuracy' },
        desc: {
          id: 'Memastikan reproduksibilitas hasil pemisahan sampel antar sesi pengujian.',
          en: 'Supports repeatable separation quality across successive batches.',
        },
      },
      {
        title: { id: 'Hemat Daya & Kompak', en: 'Energy-Efficient & Compact' },
        desc: {
          id: 'Berdaya listrik 90 W dan mendukung rotor 8 × 15 ml atau 12 × 7 ml dalam bodi meja ringkas.',
          en: 'Uses only 90 W and accommodates 8 × 15 ml or 12 × 7 ml rotors on minimal bench space.',
        },
      },
    ],
    applications: [
      { id: 'Rumah sakit, klinik, dan laboratorium patologi klinis', en: 'Hospitals, clinics, and clinical pathology labs' },
      { id: 'Pusat donor darah dan laboratorium biokimia', en: 'Blood centers and biochemistry laboratories' },
      { id: 'Laboratorium praktikum farmasi, kedokteran, dan kesehatan', en: 'Pharmacy, medical, and allied-health training labs' },
    ],
    highlights: [
      { label: { id: 'Kecepatan Maks.', en: 'Max Speed' }, value: '4000 rpm' },
      { label: { id: 'RCF Maks.', en: 'Max RCF' }, value: '2200 × g' },
      { label: { id: 'Kebisingan', en: 'Noise Level' }, value: '< 55 dB' },
    ],
  },
  {
    productNo: 5,
    slug: 'hdo55-drying-oven-bjpx-hdo55',
    readTimeMinutes: 3,
    headline: {
      id: 'Drying Oven BJPX-HDO55: Pemanasan & Pengeringan Merata Kapasitas 55 Liter',
      en: 'BJPX-HDO55 Drying Oven: Uniform 55 L Heating, Drying & Sterilization',
    },
    lead: {
      id: 'Oven pengering laboratorium bersirkulasi udara paksa dengan rentang suhu hingga 250 °C, resolusi 0,1 °C, dan uniformitas panas stabil untuk pengeringan hingga sterilisasi panas kering.',
      en: 'A forced-air convection laboratory drying oven covering RT+10 to 250 °C with 0.1 °C resolution for drying, curing, and dry-heat sterilization.',
    },
    overview: [
      {
        id: 'Drying Oven BJPX-HDO55 adalah perangkat pemanas laboratorium berkapasitas 55 liter yang dirancang untuk proses pengeringan sampel, pemanasan material, pengawetan, hingga sterilisasi peralatan gelas dengan panas kering. Sistem sirkulasi udara paksa (forced air convection) membantu distribusi suhu merata di seluruh ruang dalam oven.',
        en: 'The BJPX-HDO55 Drying Oven offers a 55-liter chamber engineered for sample drying, thermal curing, aging, and dry-heat glassware sterilization. Forced-air convection promotes consistent temperature distribution across every shelf level.',
      },
      {
        id: 'Dengan fluktuasi suhu ± 1 °C, resolusi pengaturan 0,1 °C, serta timer digital hingga 9999 menit, oven ini memudahkan pengujian berdurasi panjang secara aman dan terkendali. Dua rak standar yang dapat disesuaikan ketinggiannya memberikan fleksibilitas penataan berbagai wadah sampel.',
        en: 'With ± 1 °C fluctuation, 0.1 °C setpoint resolution, and a digital timer up to 9999 minutes, it handles extended unattended heating cycles smoothly. Two height-adjustable shelves adapt easily to varied glassware and sample trays.',
      },
    ],
    functions: [
      {
        id: 'Mengeringkan sampel tanah, agregat, bahan kimia, dan residu pengujian kadar air.',
        en: 'Dries soil, aggregate, chemical samples, and moisture-content specimens.',
      },
      {
        id: 'Melakukan sterilisasi panas kering pada peralatan laboratorium berbahan gelas dan logam.',
        en: 'Performs dry-heat sterilization on laboratory glassware and metal instruments.',
      },
      {
        id: 'Mendukung proses curing, tempering ringan, dan pengawetan sampel industri.',
        en: 'Supports thermal curing, light heat treatment, and sample conditioning.',
      },
    ],
    advantages: [
      {
        title: { id: 'Sirkulasi Forced Air Convection', en: 'Forced-Air Convection' },
        desc: {
          id: 'Menjaga keseragaman suhu (± 2,5%) di seluruh bagian ruang dalam 55 liter.',
          en: 'Maintains ± 2.5% temperature uniformity throughout the 55 L chamber.',
        },
      },
      {
        title: { id: 'Kontrol Digital Resolusi 0,1 °C', en: '0.1 °C Digital Control' },
        desc: {
          id: 'Pengaturan suhu akurat hingga 250 °C dengan timer panjang 1 sampai 9999 menit.',
          en: 'Fine setpoint precision up to 250 °C with a 1–9999 minute programmable timer.',
        },
      },
      {
        title: { id: 'Rak Modular yang Dapat Diatur', en: 'Adjustable Shelving' },
        desc: {
          id: 'Dua rak bawaan dapat diposisikan ulang mengikuti tinggi botol, cawan, atau loyang uji.',
          en: 'Two adjustable shelves accommodate tall flasks, petri dishes, and sample pans.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium teknik sipil dan pengujian kadar air tanah', en: 'Civil engineering and soil moisture laboratories' },
      { id: 'Laboratorium kimia, farmasi, dan analisis pangan', en: 'Chemistry, pharmaceutical, and food testing labs' },
      { id: 'Unit QC industri manufaktur dan lembaga penelitian', en: 'Manufacturing QC units and research institutes' },
    ],
    highlights: [
      { label: { id: 'Kapasitas', en: 'Capacity' }, value: '55 Liter' },
      { label: { id: 'Rentang Suhu', en: 'Temp. Range' }, value: 'RT+10 ~ 250 °C' },
      { label: { id: 'Resolusi', en: 'Resolution' }, value: '0.1 °C' },
    ],
  },
  {
    productNo: 6,
    slug: 'mb-0006-vertical-laminar-flow-cabinet-bbs-v1300-i',
    readTimeMinutes: 4,
    headline: {
      id: 'Vertical Laminar Flow Cabinet BBS-V1300-I: Proteksi Sampel dengan HEPA 99,999%',
      en: 'BBS-V1300-I Vertical Laminar Flow Cabinet: 99.999% HEPA Sample Protection',
    },
    lead: {
      id: 'Kabinet aliran udara laminar vertikal berlebar kerja 1200 mm dengan meja Stainless Steel 304 dan filtrasi HEPA efisiensi 99,999% untuk menjaga area kerja tetap steril dari kontaminasi silang.',
      en: 'A 1200 mm wide vertical laminar flow bench featuring a Stainless Steel 304 work deck and 99.999% HEPA filtration to safeguard samples from cross-contamination.',
    },
    overview: [
      {
        id: 'Vertical Laminar Flow Cabinet BBS-V1300-I menciptakan lingkungan kerja bersih kelas tinggi dengan mengalirkan udara tersaring HEPA secara vertikal dan laminar ke permukaan meja kerja. Udara dengan kecepatan rata-rata 0,3 hingga 0,5 m/s mendorong partikel menjauh dari sampel sehingga risiko kontaminasi silang dapat ditekan semaksimal mungkin.',
        en: 'The BBS-V1300-I Vertical Laminar Flow Cabinet creates a clean local workspace by directing HEPA-filtered laminar airflow vertically onto the work surface. Average airflow velocity of 0.3–0.5 m/s sweeps airborne particles away from sensitive samples.',
      },
      {
        id: 'Dengan dimensi internal lega 1200 × 645 × 610 mm dan bodi baja cold-rolled berlapis cat anti-bakteri, unit ini cocok untuk operasional tim yang membutuhkan ruang preparasi luas sekaligus mudah dibersihkan. Permukaan meja berbahan Stainless Steel 304 tahan korosi serta aman terhadap desinfektan laboratorium.',
        en: 'Offering a spacious 1200 × 645 × 610 mm internal work zone and an anti-bacterial coated cold-rolled steel housing, it accommodates multi-step preparation work comfortably. The Stainless Steel 304 deck resists corrosion and routine disinfectant wipe-downs.',
      },
    ],
    functions: [
      {
        id: 'Melindungi sampel biologis, kultur jaringan, atau komponen sensitif dari debu dan kontaminasi silang.',
        en: 'Protects biological samples, tissue cultures, and sensitive components from particulate contamination.',
      },
      {
        id: 'Menyediakan meja kerja steril untuk preparasi media mikrobiologi dan peracikan non-berbahaya.',
        en: 'Provides a clean benchtop for microbiological media preparation and non-hazardous assembly.',
      },
      {
        id: 'Menjaga aliran udara bersih searah (unidirectional) selama seluruh durasi kerja laboratorium.',
        en: 'Maintains steady unidirectional clean airflow throughout laboratory procedures.',
      },
    ],
    advantages: [
      {
        title: { id: 'HEPA Filter Efisiensi 99,999%', en: '99.999% HEPA Filtration' },
        desc: {
          id: 'Menyaring partikel halus dan mikroorganisme dari udara suplai sebelum menyentuh sampel.',
          en: 'Captures ultra-fine particles and microbes before air reaches the work deck.',
        },
      },
      {
        title: { id: 'Meja Kerja Stainless Steel 304', en: 'Stainless Steel 304 Work Zone' },
        desc: {
          id: 'Tahan karat, tidak bereaksi terhadap bahan pembersih rutin, dan mudah disterilkan.',
          en: 'Corrosion-resistant, non-reactive against disinfectants, and fast to sanitize.',
        },
      },
      {
        title: { id: 'Ruang Kerja Lebar 1200 mm', en: 'Wide 1200 mm Workspace' },
        desc: {
          id: 'Memungkinkan penataan rak tabung, mikroskop kecil, dan perlengkapan preparasi sekaligus.',
          en: 'Accommodates tube racks, compact instruments, and prep tools simultaneously.',
        },
      },
      {
        title: { id: 'Lapisan Bodi Anti-Bakteri', en: 'Anti-Bacterial Exterior Coating' },
        desc: {
          id: 'Konstruksi cold-rolled steel berlapis khusus mendukung standar kebersihan ruang laboratorium.',
          en: 'Coated cold-rolled steel housing aligns with strict cleanroom hygiene protocols.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium kultur jaringan tanaman dan bioteknologi', en: 'Plant tissue culture and biotechnology labs' },
      { id: 'Laboratorium mikrobiologi makanan, farmasi, dan kosmetik', en: 'Food, pharmaceutical, and cosmetic microbiology labs' },
      { id: 'Perakitan optik dan komponen elektronik presisi', en: 'Optical and precision electronics assembly' },
    ],
    highlights: [
      { label: { id: 'HEPA Filter', en: 'HEPA Efficiency' }, value: '99.999%' },
      { label: { id: 'Kecepatan Aliran', en: 'Airflow Velocity' }, value: '0.3 ~ 0.5 m/s' },
      { label: { id: 'Lebar Internal', en: 'Internal Width' }, value: '1200 mm' },
    ],
  },
  {
    productNo: 7,
    slug: 'mb-0007-lcd-digital-orbital-shaker-k-o330-pro',
    readTimeMinutes: 3,
    headline: {
      id: 'LCD Digital Orbital Shaker K-O330-Pro: Pengocokan Stabil untuk Beban Hingga 7,5 kg',
      en: 'K-O330-Pro LCD Digital Orbital Shaker: Stable Mixing up to 7.5 kg Load',
    },
    lead: {
      id: 'Pengocok orbital digital berdiameter orbit 10 mm dengan rentang kecepatan 100–500 rpm dan layar LCD untuk menghomogenkan larutan secara konsisten hingga 99 jam 59 menit.',
      en: 'A digital orbital shaker with 10 mm orbit diameter, 100–500 rpm speed control, and LCD timer up to 99h 59m for consistent laboratory mixing.',
    },
    overview: [
      {
        id: 'LCD Digital Orbital Shaker K-O330-Pro dirancang untuk menghomogenkan dan mengaduk larutan di dalam labu Erlenmeyer, gelas kimia, maupun cawan petri dengan gerakan memutar (orbital) yang halus dan konsisten. Diameter orbit 10 mm membantu aerasi dan pencampuran cairan tanpa menimbulkan percikan berlebih.',
        en: 'The K-O330-Pro LCD Digital Orbital Shaker homogenizes solutions inside Erlenmeyer flasks, beakers, and petri dishes using a smooth orbital motion. Its 10 mm orbit diameter promotes effective aeration and mixing without excessive splashing.',
      },
      {
        id: 'Kapasitas beban maksimum hingga 7,5 kg (termasuk aksesori platform) memberi fleksibilitas bagi laboratorium dengan banyak sampel paralel. Seluruh parameter kecepatan (100–500 rpm) dan waktu operasi (1 menit hingga 99 jam 59 menit) terpantau jernih pada layar LCD digital.',
        en: 'With a 7.5 kg maximum load rating (including attachment), it handles multiple vessels in parallel. Both speed (100–500 rpm) and timer (1 min to 99h 59m) are clearly monitored on its backlit LCD screen.',
      },
    ],
    functions: [
      {
        id: 'Menghomogenkan larutan reagen, media kultur cair, dan suspensi sampel kimia atau biologi.',
        en: 'Homogenizes reagent solutions, liquid culture media, and chemical/biological suspensions.',
      },
      {
        id: 'Mendukung proses ekstraksi, pelarutan lambat, dan pencucian gel (gel washing/staining).',
        en: 'Supports solvent extraction, gentle dissolution, and gel staining/washing steps.',
      },
      {
        id: 'Menjalankan pengocokan kontinyu jangka panjang dengan pengatur waktu otomatis.',
        en: 'Runs extended continuous agitation cycles with programmable shutoff.',
      },
    ],
    advantages: [
      {
        title: { id: 'Kapasitas Beban Besar 7,5 kg', en: '7.5 kg Load Capacity' },
        desc: {
          id: 'Mampu menopang beberapa labu Erlenmeyer atau wadah sampel sekaligus secara seimbang.',
          en: 'Supports multiple flasks or sample trays simultaneously with steady balance.',
        },
      },
      {
        title: { id: 'Layar LCD Kecepatan & Waktu', en: 'Clear LCD Readout' },
        desc: {
          id: 'Memudahkan pemantauan real-time kecepatan 100–500 rpm dan hitung mundur hingga hampir 100 jam.',
          en: 'Displays real-time rpm (100–500) and countdown timers up to 99h 59m at a glance.',
        },
      },
      {
        title: { id: 'Orbit Presisi 10 mm', en: '10 mm Precision Orbit' },
        desc: {
          id: 'Memberikan pencampuran lembut namun menyeluruh untuk berbagai viskositas cairan.',
          en: 'Delivers gentle yet thorough mixing across varied liquid viscosities.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium kimia analitik dan formulasi farmasi', en: 'Analytical chemistry and pharmaceutical formulation labs' },
      { id: 'Laboratorium mikrobiologi, biokimia, dan kultur sel', en: 'Microbiology, biochemistry, and cell-culture labs' },
      { id: 'Laboratorium pengujian lingkungan dan kualitas air', en: 'Environmental and water-quality testing facilities' },
    ],
    highlights: [
      { label: { id: 'Kecepatan', en: 'Speed Range' }, value: '100 ~ 500 rpm' },
      { label: { id: 'Beban Maks.', en: 'Max Load' }, value: '7.5 kg' },
      { label: { id: 'Diameter Orbit', en: 'Orbit Diameter' }, value: '10 mm' },
    ],
  },
  {
    productNo: 8,
    slug: 'stv-50ldc-vertical-counter-pressure-autoclave',
    readTimeMinutes: 4,
    headline: {
      id: 'Autoclave Vertikal STV-50LDC: Sterilisasi Uap Tekanan Tinggi 50 Liter',
      en: 'STV-50LDC Vertical Counter Pressure Autoclave: 50 L Steam Sterilization',
    },
    lead: {
      id: 'Autoklaf vertikal Class N berkapasitas 50 liter dengan suhu sterilisasi 105–134 °C dan tekanan kerja hingga 0,25 MPa untuk sterilisasi peralatan gelas, media, serta instrumen laboratorium.',
      en: 'A 50-liter Class N vertical autoclave operating at 105–134 °C and up to 0.25 MPa working pressure for sterilizing glassware, media, and lab instruments.',
    },
    overview: [
      {
        id: 'Vertical Counter Pressure Autoclave STV-50LDC adalah unit sterilisasi uap panas bertekanan tinggi dengan ruang chamber berkapasitas 50 liter (diameter φ340 × 550 mm). Desain pemuatan vertikal memudahkan penyimpanan keranjang instrumen, botol media, maupun limbah laboratorium yang hendak didekontaminasi.',
        en: 'The STV-50LDC Vertical Counter Pressure Autoclave delivers pressurized saturated-steam sterilization inside a 50-liter chamber (φ340 × 550 mm). Its top-loading vertical geometry simplifies loading instrument baskets, media bottles, and bio-waste containers.',
      },
      {
        id: 'Didukung daya pemanas 3 kW pada sumber listrik 220V / 50Hz, autoklaf ini bekerja stabil pada rentang suhu sterilisasi 105 hingga 134 °C (suhu desain 150 °C) dan tekanan desain 0,3 MPa untuk memberikan margin keselamatan operasional yang baik.',
        en: 'Powered by a 3 kW heater on standard 220V / 50Hz power, it sterilizes reliably between 105 and 134 °C (150 °C design temperature) with a 0.3 MPa design pressure rating providing strong safety margin.',
      },
    ],
    functions: [
      {
        id: 'Mensterilkan media kultur mikrobiologi, larutan tahan panas, dan botol reagen.',
        en: 'Sterilizes microbiological culture media, heat-stable liquids, and reagent bottles.',
      },
      {
        id: 'Mendekontaminasi limbah biologis dan peralatan bekas pakai sebelum dibuang.',
        en: 'Decontaminates biological waste and used labware prior to safe disposal.',
      },
      {
        id: 'Menjamin sterilitas instrumen laboratorium logam maupun gelas sebelum pengujian.',
        en: 'Ensures sterility of metal tools and glassware prior to critical assays.',
      },
    ],
    advantages: [
      {
        title: { id: 'Kapasitas Chamber 50 Liter', en: 'Generous 50 L Chamber' },
        desc: {
          id: 'Ruang internal φ340 × 550 mm cukup untuk volume botol besar dan keranjang bertingkat.',
          en: 'Internal φ340 × 550 mm space accommodates tall bottles and stacked baskets.',
        },
      },
      {
        title: { id: 'Rentang Suhu Fleksibel 105–134 °C', en: '105–134 °C Sterilization Range' },
        desc: {
          id: 'Dapat disesuaikan baik untuk sterilisasi media cair yang sensitif maupun instrumen padat.',
          en: 'Adapts seamlessly from sensitive liquid media to solid laboratory instruments.',
        },
      },
      {
        title: { id: 'Margin Desain Tekanan Tinggi', en: 'Reinforced Pressure Rating' },
        desc: {
          id: 'Tekanan kerja 0,25 MPa berada di bawah batas desain 0,3 MPa dan suhu desain 150 °C.',
          en: '0.25 MPa working pressure sits comfortably beneath its 0.3 MPa / 150 °C design ratings.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium mikrobiologi, rumah sakit, dan puskesmas', en: 'Microbiology labs, hospitals, and health centers' },
      { id: 'Industri makanan, minuman, dan farmasi', en: 'Food, beverage, and pharmaceutical QC labs' },
      { id: 'Universitas, balai penelitian, dan laboratorium pertanian', en: 'Universities, research stations, and agri labs' },
    ],
    highlights: [
      { label: { id: 'Volume Chamber', en: 'Chamber Volume' }, value: '50 Liter' },
      { label: { id: 'Suhu Sterilisasi', en: 'Sterilization Temp.' }, value: '105 ~ 134 °C' },
      { label: { id: 'Tekanan Kerja', en: 'Working Pressure' }, value: '0.25 MPa' },
    ],
  },
  {
    productNo: 9,
    slug: 'mb-0009-constant-temperature-incubator-bjpx-hii',
    readTimeMinutes: 3,
    headline: {
      id: 'Constant Temperature Incubator BJPX-HII: Stabilitas Suhu untuk Inkubasi Presisi',
      en: 'BJPX-HII Constant Temperature Incubator: Stable Thermal Control for Incubation',
    },
    lead: {
      id: 'Inkubator laboratorium dengan kestabilan suhu konstan dan sistem pengamanan termal yang andal untuk mendukung pertumbuhan kultur mikroba, uji BOD, serta pengkondisian sampel.',
      en: 'A dependable laboratory incubator built for constant-temperature stability and thermal safety across microbial culture, testing, and sample conditioning.',
    },
    overview: [
      {
        id: 'Constant Temperature Incubator BJPX-HII dirancang bagi laboratorium yang memerlukan lingkungan suhu konstan dalam durasi panjang tanpa fluktuasi berarti. Sistem kontrol suhu otomatis menjaga kondisi ruang inkubasi tetap ideal bagi pertumbuhan sel, bakteri, maupun reaksi enzimatik sensitif.',
        en: 'The BJPX-HII Constant Temperature Incubator supports laboratories requiring steady, uninterrupted thermal environments over long durations. Automated temperature regulation keeps incubation conditions optimal for microbial cultures and sensitive assays.',
      },
      {
        id: 'Dilengkapi mekanisme proteksi suhu untuk mencegah overheat yang dapat merusak sampel berharga, inkubator dengan bobot 40 kg ini ideal ditempatkan pada ruang riset universitas, klinik, hingga fasilitas kontrol mutu industri.',
        en: 'Equipped with thermal safety protection against accidental overheating of valuable samples, this 40 kg unit fits comfortably into academic research labs, clinics, and industrial QC rooms.',
      },
    ],
    functions: [
      {
        id: 'Menginkubasi cawan petri, kultur bakteri, jamur, dan sampel uji mikrobiologi pada suhu konstan.',
        en: 'Incubates petri dishes, bacterial/fungal cultures, and microbiological test samples at steady temperatures.',
      },
      {
        id: 'Mendukung pengujian stabilitas sampel, enzim, dan preparasi media uji.',
        en: 'Supports sample stability checks, enzymatic reactions, and media conditioning.',
      },
      {
        id: 'Menjaga keamanan sampel melalui sistem pengawasan serta pembatas suhu berlebih.',
        en: 'Protects active samples through built-in thermal monitoring and over-temperature safeguards.',
      },
    ],
    advantages: [
      {
        title: { id: 'Suhu Konstan yang Presisi', en: 'Precise Constant Temperature' },
        desc: {
          id: 'Meminimalkan fluktuasi termal sehingga pertumbuhan kultur dan hasil uji lebih reproducible.',
          en: 'Minimizes thermal drift for reproducible growth and assay outcomes.',
        },
      },
      {
        title: { id: 'Sistem Keamanan Suhu', en: 'Thermal Safety System' },
        desc: {
          id: 'Melindungi sampel biologis dari risiko lonjakan suhu selama inkubasi semalaman.',
          en: 'Safeguards sensitive cultures against runaway temperatures during overnight runs.',
        },
      },
      {
        title: { id: 'Konstruksi Kokoh 40 kg', en: 'Durable 40 kg Build' },
        desc: {
          id: 'Dimensi proporsional untuk penempatan meja maupun rak khusus ruang laboratorium.',
          en: 'Well-proportioned footprint suited for laboratory benches or dedicated stands.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium mikrobiologi dan biologi dasar', en: 'Microbiology and general biology laboratories' },
      { id: 'Laboratorium kesehatan, rumah sakit, dan diagnostik', en: 'Healthcare, hospital, and diagnostic labs' },
      { id: 'QC pangan, minuman, dan pengujian lingkungan', en: 'Food, beverage, and environmental QC labs' },
    ],
    highlights: [
      { label: { id: 'Kode Model', en: 'Model Code' }, value: 'BJPX-HII' },
      { label: { id: 'Estimasi Berat', en: 'Unit Weight' }, value: '40 kg' },
      { label: { id: 'Fokus Utama', en: 'Core Role' }, value: 'Constant Temp.' },
    ],
  },
  {
    productNo: 10,
    slug: 'mb-0010-vertical-laminar-flow-cabinet-bbs-v680',
    readTimeMinutes: 3,
    headline: {
      id: 'Vertical Laminar Flow Cabinet BBS-V680: Meja Kerja Steril Kompak untuk Lab Modern',
      en: 'BBS-V680 Vertical Laminar Flow Cabinet: Compact Sterile Workstation',
    },
    lead: {
      id: 'Solusi meja kerja steril berdimensi ringkas (bobot 80 kg) yang menciptakan ruang tertutup bebas debu, kuman, dan partikel asing untuk laboratorium berkapasitas ruang terbatas.',
      en: 'A compact 80 kg vertical laminar flow bench creating an enclosed, dust- and microbe-free workspace tailored for space-conscious laboratories.',
    },
    overview: [
      {
        id: 'Vertical Laminar Flow Cabinet BBS-V680 merupakan alternatif ringkas dari seri berukuran besar bagi laboratorium yang membutuhkan perlindungan area kerja steril tanpa memakan terlalu banyak ruang. Desain ruang tertutup membantu mengisolasi benda kerja dari debu lingkungan, kuman, serta partikel asing.',
        en: 'The BBS-V680 Vertical Laminar Flow Cabinet provides a space-saving alternative to full-size benches for labs requiring sterile work protection without sacrificing floor space. Its enclosed cabinet design isolates specimens from ambient dust, microbes, and stray particles.',
      },
      {
        id: 'Dengan bobot 80 kg yang lebih ringan dan mudah diposisikan dibandingkan unit 1,3 meter, BBS-V680 sangat cocok untuk satu operator pada pekerjaan inokulasi rutin, penyiapan kultur kecil, atau perakitan komponen sensitif.',
        en: 'At a manageable 80 kg weight compared to larger 1.3-meter cabinets, the BBS-V680 suits single-operator inoculation tasks, compact culture preparation, and precision component handling.',
      },
    ],
    functions: [
      {
        id: 'Menyediakan meja kerja steril tertutup yang terlindungi dari debu dan mikroorganisme udara.',
        en: 'Provides an enclosed sterile work deck shielded from airborne dust and microbes.',
      },
      {
        id: 'Mendukung prosedur inokulasi mikroba, transfer kultur, dan preparasi sampel bersih.',
        en: 'Supports microbial inoculation, culture transfers, and clean sample preparation.',
      },
      {
        id: 'Mengoptimalkan pemanfaatan ruang laboratorium kecil, klinik, maupun ruang praktikum.',
        en: 'Maximizes usable space in compact laboratories, clinics, and teaching rooms.',
      },
    ],
    advantages: [
      {
        title: { id: 'Desain Ringkas & Efisien Ruang', en: 'Space-Saving Footprint' },
        desc: {
          id: 'Mudah ditempatkan di laboratorium skala kecil atau menengah tanpa merombak tata letak.',
          en: 'Integrates easily into small or mid-sized labs without layout redesign.',
        },
      },
      {
        title: { id: 'Isolasi Area Kerja Steril', en: 'Enclosed Clean Workspace' },
        desc: {
          id: 'Melindungi objek kerja dari paparan debu, droplet, dan partikel asing dari luar kabinet.',
          en: 'Shields active workpieces from exterior dust, droplets, and stray particulates.',
        },
      },
      {
        title: { id: 'Praktis untuk Satu Operator', en: 'Single-Operator Ergonomics' },
        desc: {
          id: 'Proporsi ergonomis mempercepat persiapan rutin harian dengan bobot unit hanya 80 kg.',
          en: 'Ergonomic proportions speed up daily prep workflows at a practical 80 kg unit weight.',
        },
      },
    ],
    applications: [
      { id: 'Klinik kesehatan dan laboratorium pengujian skala kecil', en: 'Clinics and compact testing laboratories' },
      { id: 'Ruang riset universitas dan laboratorium kultur mini', en: 'University research benches and mini culture labs' },
      { id: 'Perakitan optik serta kontrol mutu komponen sensitif', en: 'Optical assembly and sensitive component QC' },
    ],
    highlights: [
      { label: { id: 'Kode Model', en: 'Model Code' }, value: 'BBS-V680' },
      { label: { id: 'Estimasi Berat', en: 'Unit Weight' }, value: '80 kg' },
      { label: { id: 'Tipe Aliran', en: 'Flow Type' }, value: 'Vertical Laminar' },
    ],
  },
  {
    productNo: 11,
    slug: 'hw-360-lab-thermostatic-biochemical-incubator',
    readTimeMinutes: 3,
    headline: {
      id: 'Biochemical Incubator HW-360: Kontrol Suhu Termostatik untuk Kultur & Uji Biokimia',
      en: 'HW-360 Biochemical Incubator: Thermostatic Control for Cultures & Assays',
    },
    lead: {
      id: 'Inkubator biokimia termostatik berbobot 30 kg untuk menciptakan lingkungan suhu stabil dan terkendali guna menumbuhkan serta memelihara sampel biologis maupun kimia.',
      en: 'A 30 kg thermostatic biochemical incubator designed to maintain a stable, controlled thermal environment for growing and preserving biological and chemical samples.',
    },
    overview: [
      {
        id: 'Lab Thermostatic Biochemical Incubator HW-360 dirancang khusus bagi laboratorium yang membutuhkan kestabilan suhu jangka panjang pada pengujian biokimia, mikrobiologi, serta pemeliharaan kultur sampel. Sistem pengaturan termostatik menjaga suhu ruang dalam tetap merata agar pertumbuhan mikroorganisme atau reaksi sampel berjalan konsisten.',
        en: 'The HW-360 Lab Thermostatic Biochemical Incubator serves laboratories requiring sustained thermal stability for biochemical assays, microbiology, and culture maintenance. Its thermostatic control loop maintains an even chamber environment so biological growth and reactions proceed consistently.',
      },
      {
        id: 'Dengan bobot unit sekitar 30 kg yang proporsional untuk penempatan di atas meja laboratorium maupun rak instrumen, HW-360 memudahkan integrasi ke laboratorium pendidikan, riset lingkungan, hingga unit kontrol mutu industri.',
        en: 'With a practical 30 kg footprint suitable for benchtops or dedicated laboratory racks, the HW-360 integrates easily into teaching labs, environmental testing units, and industrial QC facilities.',
      },
    ],
    functions: [
      {
        id: 'Menjaga suhu ruang inkubasi tetap stabil untuk penumbuhan kultur mikroba, sel, dan sampel biologis.',
        en: 'Maintains steady chamber temperatures for microbial cultures, cells, and biological specimens.',
      },
      {
        id: 'Mendukung pengujian biokimia seperti pengkondisian reagen, uji stabilitas, dan pengamatan reaksi kimia.',
        en: 'Supports biochemical workflows including reagent conditioning, stability checks, and reaction monitoring.',
      },
      {
        id: 'Memelihara sampel sensitif pada temperatur kerja yang terkontrol selama periode observasi.',
        en: 'Preserves temperature-sensitive samples under regulated conditions throughout observation periods.',
      },
    ],
    advantages: [
      {
        title: { id: 'Stabilitas Suhu Termostatik', en: 'Thermostatic Stability' },
        desc: {
          id: 'Mengurangi fluktuasi panas selama inkubasi berkepanjangan sehingga hasil pengujian lebih seragam.',
          en: 'Minimizes thermal drift during prolonged runs to deliver repeatable testing outcomes.',
        },
      },
      {
        title: { id: 'Bobot Ringkas 30 kg', en: 'Manageable 30 kg Footprint' },
        desc: {
          id: 'Praktis ditempatkan pada ruang laboratorium dengan area meja terbatas tanpa instalasi rumit.',
          en: 'Fits comfortably in space-conscious laboratories without complex floor mounting.',
        },
      },
      {
        title: { id: 'Serbaguna untuk Sampel Biologis & Kimia', en: 'Dual Biological & Chemical Utility' },
        desc: {
          id: 'Mendukung beragam protokol rutin di lab biokimia, pertanian, pangan, maupun pendidikan.',
          en: 'Adapts across routine protocols in biochemistry, agriculture, food, and academic labs.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium biokimia dan mikrobiologi universitas', en: 'University biochemistry and microbiology labs' },
      { id: 'Balai pengujian kualitas air dan lingkungan', en: 'Water-quality and environmental testing centers' },
      { id: 'Unit QC industri farmasi, makanan, dan pertanian', en: 'Pharmaceutical, food, and agricultural QC units' },
    ],
    highlights: [
      { label: { id: 'Kode Model', en: 'Model Code' }, value: 'HW-360' },
      { label: { id: 'Estimasi Berat', en: 'Unit Weight' }, value: '30 kg' },
      { label: { id: 'Aplikasi', en: 'Application' }, value: 'Biochemical' },
    ],
  },
  {
    productNo: 12,
    slug: 'ss-16h-16-tray-automatic-food-dehydrator',
    readTimeMinutes: 4,
    headline: {
      id: 'Food Dehydrator Otomatis 16 Tray SS-16H: Pengeringan 95 Liter Presisi & Higienis',
      en: 'SS-16H 16-Tray Automatic Food Dehydrator: 95 L Hygienic Precision Drying',
    },
    lead: {
      id: 'Dehidrator otomatis 16 lapis berkapasitas 95 liter dengan rentang suhu 30–90 °C dan timer hingga 24 jam untuk menurunkan kadar air bahan pangan tanpa merusak kandungan gizinya.',
      en: 'A 16-layer, 95-liter automatic dehydrator operating from 30–90 °C with a 24-hour timer to gently remove moisture while preserving nutritional value.',
    },
    overview: [
      {
        id: '16 Tray Automatic Food Dehydrator SS-16H dirancang untuk mengeringkan buah, sayuran, rempah, herbal, maupun sampel bahan pangan lainnya secara perlahan dan merata tanpa membuatnya gosong. Suhu kerja dapat diatur presisi pada rentang 30 °C hingga 90 °C sesuai karakter bahan.',
        en: 'The SS-16H 16-Tray Automatic Food Dehydrator dries fruits, vegetables, herbs, spices, and experimental food samples gently and evenly without scorching. Operators can tune temperatures precisely between 30 °C and 90 °C to match each raw material.',
      },
      {
        id: 'Volume ruang sekitar 95 liter dengan 16 rak susun memungkinkan pemrosesan batch skala laboratorium maupun produksi UMKM secara efisien. Daya maksimum 1500 Watt dengan konsumsi rata-rata 900–1200 W/jam serta timer 0–24 jam membuat pengoperasian harian lebih hemat dan terkontrol.',
        en: 'Its ~95-liter chamber fitted with 16 stacked trays boosts batch throughput for R&D food labs and small-scale producers alike. Rated at 1500 W max (900–1200 W/h typical draw) with a 0–24 hour timer, it balances efficiency with unattended control.',
      },
    ],
    functions: [
      {
        id: 'Mengurangi kadar air pada buah, sayur, daging olahan, herbal, dan rempah untuk memperpanjang daya simpan.',
        en: 'Lowers moisture content in fruits, vegetables, herbs, and spices to extend shelf life.',
      },
      {
        id: 'Menjaga warna alami, aroma, serta kandungan gizi bahan melalui pemanasan suhu rendah yang stabil.',
        en: 'Preserves natural color, aroma, and nutritional integrity via gentle low-temperature drying.',
      },
      {
        id: 'Mendukung uji coba formulasi produk pangan kering di laboratorium teknologi pangan.',
        en: 'Supports dried-product formulation trials in food technology laboratories.',
      },
    ],
    advantages: [
      {
        title: { id: 'Kapasitas Besar 16 Lapis (± 95 Liter)', en: '16-Layer / ~95 L Capacity' },
        desc: {
          id: 'Menampung volume bahan tinggi dalam satu siklus pengeringan sekaligus menghemat waktu proses.',
          en: 'Processes generous sample or production batches in a single drying cycle.',
        },
      },
      {
        title: { id: 'Rentang Suhu Luas 30–90 °C', en: '30–90 °C Adjustable Temp.' },
        desc: {
          id: 'Fleksibel untuk bahan sensitif panas seperti daun herbal hingga pengeringan rempah dan daging.',
          en: 'Adapts from delicate botanical leaves to denser roots, spices, and proteins.',
        },
      },
      {
        title: { id: 'Timer Otomatis 0–24 Jam', en: '0–24 Hour Auto Timer' },
        desc: {
          id: 'Memudahkan pengeringan durasi panjang dengan konsumsi daya rata-rata efisien 900–1200 W/jam.',
          en: 'Enables unattended overnight drying with an economical 900–1200 W/h average draw.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium teknologi pangan dan hasil pertanian', en: 'Food technology and agricultural product labs' },
      { id: 'Riset herbal, tanaman obat, dan simplisia farmasi', en: 'Herbal, medicinal plant, and botanical R&D' },
      { id: 'Unit pengolahan pangan kering skala menengah & UMKM', en: 'Mid-scale dried food processing and pilot plants' },
    ],
    highlights: [
      { label: { id: 'Jumlah Tray', en: 'Tray Count' }, value: '16 Layers' },
      { label: { id: 'Volume Ruang', en: 'Volume' }, value: '± 95 Liter' },
      { label: { id: 'Rentang Suhu', en: 'Temp. Range' }, value: '30 – 90 °C' },
    ],
  },
  {
    productNo: 13,
    slug: 'mpss-304-processing-table',
    readTimeMinutes: 2,
    headline: {
      id: 'Processing Table MPSS-304: Meja Kerja Higienis untuk Preparasi Pangan & Lab',
      en: 'MPSS-304 Processing Table: Hygienic Prep Workstation for Food & Lab Use',
    },
    lead: {
      id: 'Meja kerja produksi lokal berbobot kokoh 50 kg yang dirancang khusus untuk aktivitas pengolahan pangan, pemotongan, preparasi bahan baku, serta kebutuhan laboratorium industri.',
      en: 'A sturdy 50 kg locally built workstation tailored for food processing, cutting, raw-material preparation, and general industrial laboratory workflows.',
    },
    overview: [
      {
        id: 'Processing Table MPSS-304 merupakan meja kerja fungsional buatan Indonesia yang mendukung kebutuhan higienitas tinggi pada area preparasi makanan, pemotongan daging, serta persiapan sampel laboratorium. Konstruksinya dirancang kokoh untuk menopang peralatan timbang, mesin pengolah ringan, maupun aktivitas pemotongan berulang.',
        en: 'The locally manufactured MPSS-304 Processing Table provides a durable, hygienic work surface for food preparation, meat cutting, and laboratory sample handling. Built to support scales, compact processing units, and repetitive prep tasks, it anchors busy production benches reliably.',
      },
      {
        id: 'Sebagai produk lokal berbobot 50 kg, meja ini mudah dirawat, dibersihkan setiap selesai shift kerja, serta dapat dipadukan dengan peralatan pengolahan maupun instrumen pengujian lain dalam tata letak ruang produksi.',
        en: 'Weighing 50 kg as a local unit, it is straightforward to clean between shifts and integrates neatly alongside processing machines and testing equipment across workshop or laboratory layouts.',
      },
    ],
    functions: [
      {
        id: 'Menyediakan permukaan kerja higienis untuk pengolahan bahan pangan dan pemotongan.',
        en: 'Offers a hygienic bench surface for food processing and cutting tasks.',
      },
      {
        id: 'Menjadi meja preparasi bahan baku atau sampel uji sebelum tahap pengujian/pengemasan.',
        en: 'Serves as a dedicated staging and prep table prior to testing or packaging.',
      },
      {
        id: 'Menopang instrumen pendukung seperti timbangan meja, alat iris, dan wadah bahan.',
        en: 'Supports benchtop scales, slicing tools, and staging containers stably.',
      },
    ],
    advantages: [
      {
        title: { id: 'Produk Lokal Indonesia (TKDN/Lokal)', en: 'Locally Manufactured' },
        desc: {
          id: 'Mendukung ketersediaan unit lebih cepat serta kemudahan layanan purna jual dan penyesuaian ruang.',
          en: 'Ensures faster lead times, local support, and straightforward maintenance.',
        },
      },
      {
        title: { id: 'Konstruksi Stabil 50 kg', en: 'Solid 50 kg Stability' },
        desc: {
          id: 'Kokoh dan tidak mudah bergeser saat digunakan untuk pemotongan maupun aktivitas preparasi berat.',
          en: 'Remains firm and steady during cutting and heavy-duty prep routines.',
        },
      },
      {
        title: { id: 'Fleksibel Lintas Sektor', en: 'Multi-Sector Versatility' },
        desc: {
          id: 'Ideal dipakai di dapur produksi pangan, rumah potong higienis, hingga ruang preparasi laboratorium.',
          en: 'Fits food-production rooms, hygienic processing lines, and laboratory prep areas.',
        },
      },
    ],
    applications: [
      { id: 'Fasilitas pengolahan pangan dan dapur industri', en: 'Food processing facilities and industrial kitchens' },
      { id: 'Laboratorium teknologi hasil pertanian dan perikanan', en: 'Agriculture and fisheries technology labs' },
      { id: 'Ruang preparasi sampel industri dan workshop', en: 'Industrial sample preparation rooms and workshops' },
    ],
    highlights: [
      { label: { id: 'Kode Model', en: 'Model Code' }, value: 'MPSS-304' },
      { label: { id: 'Klasifikasi', en: 'Origin Class' }, value: 'Lokal (IDN)' },
      { label: { id: 'Estimasi Berat', en: 'Unit Weight' }, value: '50 kg' },
    ],
  },
  {
    productNo: 14,
    slug: 'zdhw-9b-automatic-oxygen-bomb-calorimeter',
    readTimeMinutes: 4,
    headline: {
      id: 'Oxygen Bomb Calorimeter BXT-ZDHW-9B: Uji Nilai Kalor Bahan Bakar Presisi Tinggi',
      en: 'BXT-ZDHW-9B Automatic Oxygen Bomb Calorimeter: High-Precision Calorific Testing',
    },
    lead: {
      id: 'Kalorimeter bom oksigen otomatis berbasis mikrokomputer berkapasitas panas ± 10.500 J/K dan uji tekanan bom hingga 20,0 MPa untuk mengukur nilai kalor bahan padat maupun cair.',
      en: 'A microcomputer-controlled automatic oxygen bomb calorimeter (~10,500 J/K heat capacity, 20.0 MPa pressure-tested bomb) for determining calorific value.',
    },
    overview: [
      {
        id: 'High Precision Microcomputer Automatic Oxygen Bomb Calorimeter BXT-ZDHW-9B dirancang untuk mengukur nilai kalor (jumlah energi panas) yang dilepaskan dari pembakaran sempurna suatu bahan seperti batu bara, biomassa, briket, bahan bakar cair, maupun sampel pangan dan pakan.',
        en: 'The BXT-ZDHW-9B Automatic Oxygen Bomb Calorimeter measures the gross calorific value released during complete combustion of coal, biomass, briquettes, liquid fuels, food, or animal feed specimens.',
      },
      {
        id: 'Bejana bom oksigen bervolume 300 ml (massa 2,5 kg, dimensi φ86 × 181 mm) dirancang untuk tekanan kerja pengisian oksigen 2,8–3,0 MPa (maks. 3,2 MPa) dan telah diuji tekan air hingga 20,0 MPa. Dengan silinder air luar berkapasitas sekitar 45 liter, instrumen ini menjaga kestabilan lingkungan termal selama pengukuran berlangsung.',
        en: 'Its 300 ml oxygen bomb vessel (2.5 kg, φ86 × 181 mm) operates at 2.8–3.0 MPa charging pressure (3.2 MPa max) and undergoes hydrostatic testing to 20.0 MPa. Paired with an ~45 L outer water jacket, it maintains high thermal stability throughout each test run.',
      },
    ],
    functions: [
      {
        id: 'Menentukan nilai kalor bruto (gross calorific value) pada batu bara, kokas, biomassa, dan bahan bakar padat.',
        en: 'Determines gross calorific value of coal, coke, biomass, and solid fuels.',
      },
      {
        id: 'Menganalisis kandungan energi pada sampel bahan bakar cair, minyak, dan limbah industri (RDF).',
        en: 'Measures energy content in liquid fuels, oils, and refuse-derived fuel (RDF).',
      },
      {
        id: 'Mendukung pengujian nilai energi pada riset nutrisi pangan serta pakan ternak.',
        en: 'Supports gross energy evaluation in food nutrition and animal-feed R&D.',
      },
    ],
    advantages: [
      {
        title: { id: 'Uji Tekanan Bejana 20,0 MPa', en: '20.0 MPa Pressure-Tested Bomb' },
        desc: {
          id: 'Memberikan tingkat keselamatan tinggi saat pengisian oksigen kerja 2,8–3,0 MPa.',
          en: 'Provides substantial safety margin for 2.8–3.0 MPa oxygen charging cycles.',
        },
      },
      {
        title: { id: 'Kapasitas Panas ± 10.500 J/K', en: '~10,500 J/K Heat Capacity' },
        desc: {
          id: 'Stabilitas sistem termal diperkuat oleh silinder air eksternal bervolume sekitar 45 liter.',
          en: 'Supported by an ~45 L outer water cylinder for consistent baseline readings.',
        },
      },
      {
        title: { id: 'Kontrol Otomatis Mikrokomputer', en: 'Automated Microcomputer Control' },
        desc: {
          id: 'Meminimalkan intervensi manual selama proses pengujian serta mempercepat perhitungan nilai kalor.',
          en: 'Streamlines test execution and automates calorific calculation accurately.',
        },
      },
    ],
    applications: [
      { id: 'Pembangkit listrik tenaga uap (PLTU) dan industri pertambangan batu bara', en: 'Power generation plants and coal mining labs' },
      { id: 'Laboratorium energi terbarukan, briket, dan biomassa', en: 'Renewable energy, briquette, and biomass labs' },
      { id: 'Industri semen, petrokimia, dan universitas teknik energi', en: 'Cement, petrochemical, and energy engineering faculties' },
    ],
    highlights: [
      { label: { id: 'Kapasitas Panas', en: 'Heat Capacity' }, value: '± 10500 J/K' },
      { label: { id: 'Tekanan Kerja Bom', en: 'Working Pressure' }, value: '2.8 – 3.0 MPa' },
      { label: { id: 'Volume Bom', en: 'Bomb Volume' }, value: '300 ml' },
    ],
  },
  {
    productNo: 15,
    slug: 'hmr40-hummer-mill-agr-hmr40',
    readTimeMinutes: 3,
    headline: {
      id: 'Hammer Mill AGR-HMR40: Penepungan Bahan Pertanian & Pakan Kapasitas 400 kg/jam',
      en: 'AGR-HMR40 Hammer Mill: 400 kg/h Grinding for Agro & Feed Processing',
    },
    lead: {
      id: 'Mesin penepung lokal bertenaga 2200 Watt (220V) dengan pilihan saringan 3 mm dan 2 mm untuk menggiling bahan kering secara cepat hingga kapasitas 400 kg/jam.',
      en: 'A 2200 W (220V) locally built hammer mill supplied with 3 mm and 2 mm screens delivering up to 400 kg/h dry-material grinding throughput.',
    },
    overview: [
      {
        id: 'Hummer Mill AGR-HMR40 adalah mesin penggiling/penepung buatan lokal yang dirancang untuk menghancurkan dan menghaluskan bahan baku pertanian kering seperti jagung, bungkil, dedak, maupun bahan pakan ternak sebelum tahap pencetakan pelet atau pencampuran formulasi.',
        en: 'The AGR-HMR40 Hammer Mill is a locally manufactured grinder built to pulverize dry agricultural inputs such as corn, grain residues, and feed ingredients prior to mixing or pelletizing.',
      },
      {
        id: 'Dengan motor listrik 2200 Watt pada tegangan rumah/bengkel 220V dan kapasitas kerja hingga 400 kg/jam, mesin ini ideal untuk unit produksi skala kecil-menengah maupun fasilitas riset agribisnis. Tersedia saringan 3 mm dan 2 mm dalam dimensi ringkas 100 × 80 × 95 cm.',
        en: 'Powered by a 2200 W single-phase 220V motor achieving up to 400 kg/h throughput, it suits pilot plants, farms, and agricultural R&D centers. It comes equipped with 3 mm and 2 mm screens inside a compact 100 × 80 × 95 cm frame.',
      },
    ],
    functions: [
      {
        id: 'Menggiling bahan biji-bijian dan bahan baku pakan kering menjadi butiran halus atau tepung.',
        en: 'Grinds dry grains and feed ingredients into fine meal or uniform grist.',
      },
      {
        id: 'Menyesuaikan ukuran partikel output dengan mudah menggunakan saringan 3 mm dan 2 mm.',
        en: 'Controls output particle size flexibly using interchangeable 3 mm and 2 mm screens.',
      },
      {
        id: 'Mempersiapkan bahan baku homogen sebelum proses pencampuran maupun pencetakan pelet.',
        en: 'Preps homogeneous raw feedstock prior to blending and pelletizing stages.',
      },
    ],
    advantages: [
      {
        title: { id: 'Kapasitas Tinggi 400 kg/jam', en: '400 kg/h Throughput' },
        desc: {
          id: 'Mendukung kebutuhan produksi harian dan praktikum pengolahan hasil pertanian dengan efisien.',
          en: 'Accelerates daily feed-milling batches and agricultural teaching workflows.',
        },
      },
      {
        title: { id: 'Tegangan Standar 220V (2200 W)', en: 'Single-Phase 220V Power' },
        desc: {
          id: 'Dapat dioperasikan tanpa memerlukan instalasi listrik tiga fasa khusus.',
          en: 'Operates directly on standard 220V supply without three-phase wiring.',
        },
      },
      {
        title: { id: 'Dua Ukuran Saringan (3 mm & 2 mm)', en: 'Dual Screens (3 mm & 2 mm)' },
        desc: {
          id: 'Memungkinkan penyesuaian tekstur gilingan sesuai jenis ternak atau spesifikasi pengujian.',
          en: 'Lets operators tailor output coarseness to feed type or research specs.',
        },
      },
    ],
    applications: [
      { id: 'Workshop pengolahan pakan ternak dan perikanan', en: 'Livestock and aquaculture feed workshops' },
      { id: 'Fakultas pertanian, peternakan, dan sekolah vokasi (SMK)', en: 'Agricultural, animal-science, and vocational schools' },
      { id: 'Industri penepungan skala kecil dan menengah', en: 'Small to mid-scale dry milling enterprises' },
    ],
    highlights: [
      { label: { id: 'Kapasitas', en: 'Throughput' }, value: '400 kg/jam' },
      { label: { id: 'Daya Listrik', en: 'Power' }, value: '2200 W / 220V' },
      { label: { id: 'Saringan', en: 'Screens' }, value: '3 mm & 2 mm' },
    ],
  },
  {
    productNo: 16,
    slug: 'mb-0016-mesin-peletizer-120kgh',
    readTimeMinutes: 3,
    headline: {
      id: 'Mesin Peletizer 120KGH: Pencetak Pelet Pakan Ikan & Ternak Buatan Lokal',
      en: '120KGH Pelletizer Machine: Locally Built Fish & Livestock Feed Pellet Mill',
    },
    lead: {
      id: 'Mesin pencetak pelet pakan ikan dan ternak produksi lokal berbobot kokoh 180 kg untuk mengubah campuran bahan baku tepung menjadi pelet seragam secara produktif.',
      en: 'A heavy-duty 180 kg locally manufactured pelletizer designed to form blended dry mash into uniform fish and livestock feed pellets.',
    },
    overview: [
      {
        id: 'Mesin Peletizer 120KGH adalah perangkat pengolahan pakan buatan Indonesia yang berfungsi mencetak campuran bahan baku pakan menjadi butiran pelet padat bagi budidaya perikanan maupun peternakan. Konstruksi rangka berbobot 180 kg dirancang tahan getaran untuk pemakaian operasional berkelanjutan.',
        en: 'The 120KGH Pelletizer Machine is an Indonesian-built feed processor engineered to compress formulated dry ingredients into dense, uniform pellets for aquaculture and livestock operations. Its 180 kg frame provides rugged vibration damping during continuous runs.',
      },
      {
        id: 'Pembuatan pelet sendiri membantu peternak, institusi riset pakan, serta unit pendidikan vokasi mengontrol komposisi nutrisi secara mandiri, mengurangi limbah pakan tercecer, dan meningkatkan efisiensi penyimpanan pakan.',
        en: 'In-house pelletizing allows farms, research stations, and vocational centers to control feed nutrition directly, reduce waste during feeding, and streamline long-term feed storage.',
      },
    ],
    functions: [
      {
        id: 'Mencetak campuran tepung pakan menjadi pelet pakan ikan dan ternak berbentuk seragam.',
        en: 'Forms blended feed mash into uniform fish and livestock pellets.',
      },
      {
        id: 'Mendukung pembuatan pakan formulasi khusus untuk riset nutrisi perikanan dan peternakan.',
        en: 'Supports custom-formulated pellet batches for aquaculture and animal-nutrition trials.',
      },
      {
        id: 'Melengkapi lini produksi bersama mesin penepung (hammer mill) dan mixer pakan.',
        en: 'Pairs seamlessly downstream of hammer mills and dry feed mixers.',
      },
    ],
    advantages: [
      {
        title: { id: 'Rangka Berat & Tangguh 180 kg', en: 'Rugged 180 kg Construction' },
        desc: {
          id: 'Menjaga stabilitas mekanis dan meredam getaran saat mesin mencetak bahan pakan bervolume.',
          en: 'Maintains mechanical stability and damps vibration under continuous load.',
        },
      },
      {
        title: { id: 'Kualitas Produksi Lokal', en: 'Local Support & Parts Access' },
        desc: {
          id: 'Memudahkan ketersediaan suku cadang, perawatan rutin, dan pendampingan teknis dalam negeri.',
          en: 'Simplifies spare-part sourcing, servicing, and technical assistance locally.',
        },
      },
      {
        title: { id: 'Efisiensi Formulasi Mandiri', en: 'Custom Feed Flexibility' },
        desc: {
          id: 'Ideal untuk memproduksi pakan uji coba maupun kebutuhan harian sesuai rasio nutrisi target.',
          en: 'Enables trial or daily feed production matched to target nutritional formulas.',
        },
      },
    ],
    applications: [
      { id: 'Unit budidaya ikan air tawar dan tambak', en: 'Freshwater aquaculture and fish-farming units' },
      { id: 'Peternakan unggas, sapi, kambing, dan kelinci', en: 'Poultry, cattle, goat, and livestock farms' },
      { id: 'Balai riset perikanan/peternakan dan politeknik pertanian', en: 'Fisheries/livestock research centers and polytechnics' },
    ],
    highlights: [
      { label: { id: 'Kelas Kapasitas', en: 'Capacity Class' }, value: '120 kg/jam' },
      { label: { id: 'Klasifikasi', en: 'Origin Class' }, value: 'Lokal (IDN)' },
      { label: { id: 'Estimasi Berat', en: 'Unit Weight' }, value: '180 kg' },
    ],
  },
  {
    productNo: 17,
    slug: 'mb-0017-table-top-low-speed-centrifuge-bkc-tl4c',
    readTimeMinutes: 3,
    headline: {
      id: 'Table Top Centrifuge BKC-TL4C: Ringan, Presisi ±10 rpm & Kapasitas 8×20 ml',
      en: 'BKC-TL4C Table Top Centrifuge: Lightweight ±10 rpm Precision & 8×20 ml Rotor',
    },
    lead: {
      id: 'Sentrifus meja ultra-ringan (7,5 kg net) berkecepatan hingga 4000 rpm dengan presisi ±10 rpm, timer hingga detik (1s–99m59s), dan dukungan tabung hingga 8 × 20 ml.',
      en: 'A lightweight 7.5 kg net benchtop centrifuge delivering 4000 rpm at ±10 rpm accuracy, second-level timing, and an 8 × 20 ml rotor capacity.',
    },
    overview: [
      {
        id: 'Table Top Low Speed Centrifuge BKC-TL4C dirancang untuk memisahkan komponen sampel cair berdasarkan perbedaan densitas menggunakan gaya sentrifugal hingga 1880 × g (kecepatan maks. 4000 rpm). Dibandingkan unit meja standar, BKC-TL4C unggul dari sisi dimensi kompak (310 × 270 × 210 mm) dan bobot bersih yang sangat ringan hanya 7,5 kg.',
        en: 'The BKC-TL4C Table Top Low Speed Centrifuge separates liquid sample components by density using up to 1880 × g centrifugal force (4000 rpm max). It stands out for its ultra-compact 310 × 270 × 210 mm housing and light 7.5 kg net weight.',
      },
      {
        id: 'Presisi kecepatan mencapai ±10 rpm, rentang waktu dapat diatur detail mulai dari 1 detik hingga 99 menit 59 detik, serta tingkat kebisingan tetap rendah (≤ 55 dB). Catu daya universal AC 100–240V memudahkan pemakaian di berbagai lokasi laboratorium maupun fasilitas kesehatan.',
        en: 'Speed accuracy reaches ±10 rpm, timing adjusts from 1 second up to 99 min 59 s, and noise stays at or below 55 dB. Universal AC 100–240V input supports flexible deployment across clinical and academic labs.',
      },
    ],
    functions: [
      {
        id: 'Memisahkan serum, plasma, urin, dan suspensi sampel cair hingga volume 20 ml per tabung.',
        en: 'Separates serum, plasma, urine, and liquid suspensions up to 20 ml per tube.',
      },
      {
        id: 'Menjalankan protokol sentrifugasi berpresisi tinggi dengan resolusi pengaturan waktu per detik.',
        en: 'Executes precise centrifugation protocols with second-resolution timing control.',
      },
      {
        id: 'Mendukung preparasi sampel cepat di meja laboratorium klinis maupun klinik satelit.',
        en: 'Enables rapid benchtop sample preparation in clinics and teaching rooms.',
      },
    ],
    advantages: [
      {
        title: { id: 'Presisi Kecepatan ±10 rpm', en: '±10 rpm Speed Precision' },
        desc: {
          id: 'Kontrol putaran yang lebih ketat membantu menjaga konsistensi pemisahan sampel antar batch.',
          en: 'Tight speed regulation ensures consistent separation quality across batches.',
        },
      },
      {
        title: { id: 'Kapasitas Tabung 8 × 20 ml', en: '8 × 20 ml Rotor Capacity' },
        desc: {
          id: 'Menangani tabung bervolume lebih besar dibandingkan sentrifus meja mini kelas 15 ml.',
          en: 'Accommodates larger 20 ml tubes compared to standard 15 ml mini centrifuges.',
        },
      },
      {
        title: { id: 'Ultra-Ringan & Senyap (≤ 55 dB)', en: 'Lightweight & Quiet (≤ 55 dB)' },
        desc: {
          id: 'Bobot bersih hanya 7,5 kg dengan catu daya universal AC 100–240V (250 W).',
          en: 'Just 7.5 kg net weight powered by universal AC 100–240V (250 W).',
        },
      },
    ],
    applications: [
      { id: 'Klinik pratama, rumah sakit, dan laboratorium diagnostik', en: 'Clinics, hospitals, and diagnostic laboratories' },
      { id: 'Laboratorium kimia, biokimia, dan bioteknologi kampus', en: 'University chemistry, biochemistry, and biotech labs' },
      { id: 'Unit pengujian kualitas sampel cair di industri', en: 'Industrial liquid-sample QC benches' },
    ],
    highlights: [
      { label: { id: 'Kecepatan / RCF', en: 'Speed / RCF' }, value: '4000 rpm / 1880×g' },
      { label: { id: 'Kapasitas Maks.', en: 'Max Capacity' }, value: '8 × 20 ml' },
      { label: { id: 'Presisi', en: 'Precision' }, value: '± 10 rpm' },
    ],
  },
  {
    productNo: 18,
    slug: 'mb-0018-portable-pressure-steam-sterilizer-stp-e24',
    readTimeMinutes: 3,
    headline: {
      id: 'Portable Steam Sterilizer STP-E24: Sterilisasi Uap Praktis 24 Liter',
      en: 'STP-E24 Portable Pressure Steam Sterilizer: Practical 24 L Autoclave',
    },
    lead: {
      id: 'Sterilisator uap portabel berkapasitas 24 liter (Ø280 × 390 mm) dengan daya 2,0 kW dan suhu kerja 126 °C untuk membasmi bakteri, virus, jamur, hingga spora secara efektif.',
      en: 'A 24-liter portable steam sterilizer (Ø280 × 390 mm, 2.0 kW) operating at 126 °C / 0.142 MPa to eliminate bacteria, viruses, fungi, and spores.',
    },
    overview: [
      {
        id: 'Portable Pressure Steam Sterilizer STP-E24 merupakan autoklaf ringkas berbobot 25 kg yang dirancang untuk memberikan sterilisasi uap bertekanan di lokasi dengan mobilitas tinggi maupun ruang laboratorium terbatas. Ruang chamber berukuran Ø280 × 390 mm (volume 24 liter) mampu memuat instrumen bedah minor, botol media, dan peralatan gelas rutin.',
        en: 'The STP-E24 Portable Pressure Steam Sterilizer is a compact 25 kg autoclave built for dependable steam sterilization where space is limited or mobility is required. Its Ø280 × 390 mm (24-liter) chamber handles minor instruments, media flasks, and everyday glassware.',
      },
      {
        id: 'Bekerja pada tegangan AC 220V (50/60Hz) dengan daya pemanas 2,0 kW, unit ini mencapai suhu sterilisasi terukur 126 °C pada tekanan kerja 0,142 MPa — cukup untuk menginaktivasi berbagai jenis mikroorganisme termasuk spora yang tahan panas.',
        en: 'Running on standard AC 220V (50/60Hz) with a 2.0 kW heating element, it achieves 126 °C rated sterilization temperature at 0.142 MPa working pressure — effectively inactivating resilient microbes and spores.',
      },
    ],
    functions: [
      {
        id: 'Mensterilkan peralatan logam, gelas, kain kasa, serta perlengkapan klinik dan laboratorium.',
        en: 'Sterilizes metal tools, glassware, dressings, and routine clinical/labware.',
      },
      {
        id: 'Membasmi bakteri, virus, jamur, dan spora melalui paparan uap jenuh bertekanan.',
        en: 'Eliminates bacteria, viruses, fungi, and spores via pressurized saturated steam.',
      },
      {
        id: 'Mendukung kebutuhan sterilisasi lapangan, klinik satelit, dan laboratorium skala kecil.',
        en: 'Supports field clinics, satellite labs, and compact teaching stations.',
      },
    ],
    advantages: [
      {
        title: { id: 'Ringkas & Mudah Dipindahkan (25 kg)', en: 'Portable 25 kg Design' },
        desc: {
          id: 'Cocok untuk laboratorium kecil, klinik, maupun unit pelayanan medis bergerak.',
          en: 'Easy to position in compact labs, clinics, or mobile healthcare units.',
        },
      },
      {
        title: { id: 'Suhu Kerja Efektif 126 °C', en: 'Effective 126 °C Operation' },
        desc: {
          id: 'Tekanan kerja terukur 0,142 MPa memastikan penetrasi uap optimal ke seluruh permukaan alat.',
          en: 'Rated 0.142 MPa working pressure ensures thorough steam penetration.',
        },
      },
      {
        title: { id: 'Daya Hemat 2,0 kW (220V)', en: 'Practical 2.0 kW Power' },
        desc: {
          id: 'Tidak membutuhkan suplai daya tiga fasa dan cepat mencapai kondisi siap sterilisasi.',
          en: 'Operates on standard single-phase 220V power with rapid warm-up.',
        },
      },
    ],
    applications: [
      { id: 'Klinik kesehatan, praktik dokter/gigi, dan laboratorium mini', en: 'Medical/dental clinics and compact laboratories' },
      { id: 'Laboratorium mikrobiologi dasar sekolah & universitas', en: 'School and university introductory microbiology labs' },
      { id: 'Usaha pengolahan jamur tiram dan kultur media sederhana', en: 'Mushroom cultivation and small-scale media prep' },
    ],
    highlights: [
      { label: { id: 'Volume Chamber', en: 'Volume' }, value: '24 Liter' },
      { label: { id: 'Suhu Kerja', en: 'Rated Temp.' }, value: '126 °C' },
      { label: { id: 'Tekanan Kerja', en: 'Rated Pressure' }, value: '0.142 MPa' },
    ],
  },
  {
    productNo: 19,
    slug: 'nk1100f-automatic-kjeldahl-analyzer',
    readTimeMinutes: 4,
    headline: {
      id: 'Automatic Kjeldahl Analyzer NK1100F: Analisis Protein Kasar Cepat 5–10 Menit',
      en: 'NK1100F Automatic Kjeldahl Analyzer: Rapid 5–10 Min Crude Protein Analysis',
    },
    lead: {
      id: 'Sistem distilasi dan titrasi Kjeldahl otomatis berpresisi reproduksibilitas ± 0,5% dengan rentang ukur 0,1–240 mg nitrogen untuk penentuan kadar protein kasar yang akurat.',
      en: 'An automated Kjeldahl analyzer delivering ±0.5% reproducibility across a 0.1–240 mg nitrogen range for fast, reliable crude protein determination.',
    },
    overview: [
      {
        id: 'Automatic Kjeldahl Analyzer Model NK1100F merupakan instrumen analisis kimia presisi tinggi yang digunakan untuk menentukan kadar nitrogen dan protein kasar (crude protein) pada sampel pangan, hasil pertanian, pakan ternak, maupun pupuk. Waktu analisis per sampel sangat cepat, berkisar antara 5 hingga 10 menit.',
        en: 'The NK1100F Automatic Kjeldahl Analyzer is a high-precision analytical system designed to quantify nitrogen and crude protein in food, agricultural commodities, animal feed, and fertilizers. Typical run times take only 5 to 10 minutes per sample.',
      },
      {
        id: 'Dengan rentang pengukuran luas 0,1 mg hingga 240 mg, reproduksibilitas kesalahan relatif nilai rata-rata ± 0,5%, serta konsumsi air distilasi rendah sekitar 1,5 liter/menit, instrumen berdaya 2 kW ini meningkatkan produktivitas sekaligus konsistensi laboratorium uji akreditasi.',
        en: 'Covering a wide 0.1 mg to 240 mg measurement range with ±0.5% relative mean error reproducibility and modest 1.5 L/min cooling water usage, this 2 kW analyzer raises throughput and confidence for accredited testing labs.',
      },
    ],
    functions: [
      {
        id: 'Mengukur kadar nitrogen total dan menghitung kandungan protein kasar (crude protein) sampel.',
        en: 'Quantifies total nitrogen and computes crude protein percentages accurately.',
      },
      {
        id: 'Mengotomatisasi proses distilasi untuk meminimalkan variasi operator serta paparan bahan kimia.',
        en: 'Automates distillation to reduce operator variance and chemical handling exposure.',
      },
      {
        id: 'Mendukung pengujian mutu nutrisi pangan, susu, biji-bijian, pakan ternak, dan analisis tanah.',
        en: 'Supports nutritional QA/QC for food, dairy, grains, feed, and soil samples.',
      },
    ],
    advantages: [
      {
        title: { id: 'Reproduksibilitas Tinggi (± 0,5%)', en: '±0.5% Reproducibility' },
        desc: {
          id: 'Menjamin keandalan hasil uji berulang untuk standar laboratorium analitik dan QC industri.',
          en: 'Delivers high analytical repeatability suited for accredited and industrial QC labs.',
        },
      },
      {
        title: { id: 'Analisis Cepat 5–10 Menit', en: '5–10 Minute Run Time' },
        desc: {
          id: 'Mempercepat antrean pengujian harian tanpa mengorbankan akurasi pembacaan.',
          en: 'Accelerates daily sample throughput without sacrificing precision.',
        },
      },
      {
        title: { id: 'Rentang Ukur Luas 0,1–240 mg', en: '0.1–240 mg Wide Range' },
        desc: {
          id: 'Fleksibel menangani sampel berkadar protein sangat rendah hingga konsentrat tinggi.',
          en: 'Handles everything from trace-nitrogen samples up to high-protein concentrates.',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium uji mutu pangan, minuman, dan produk susu', en: 'Food, beverage, and dairy QA/QC laboratories' },
      { id: 'Industri pakan ternak, pertanian, dan pupuk', en: 'Animal feed, agriculture, and fertilizer industries' },
      { id: 'Balai pengujian pemerintah (BPOM/BSN) dan riset universitas', en: 'National regulatory labs and university chemistry centers' },
    ],
    highlights: [
      { label: { id: 'Rentang Ukur', en: 'Range' }, value: '0.1 – 240 mg' },
      { label: { id: 'Waktu Uji', en: 'Test Time' }, value: '5 – 10 mnt' },
      { label: { id: 'Reproduksibilitas', en: 'Repeatability' }, value: '± 0.5%' },
    ],
  },
  {
    productNo: 20,
    slug: 'lgl-30l-drying-oven-lgl-30l',
    readTimeMinutes: 3,
    headline: {
      id: 'Vertical Drying Oven LGL-30L: Pemanasan Hingga 300 °C Sirkulasi Double Duct',
      en: 'LGL-30L Vertical Drying Oven: Up to 300 °C Double-Duct Convection',
    },
    lead: {
      id: 'Oven pengering vertikal 30 liter bersistem konveksi saluran ganda (double duct) dengan rentang suhu tinggi hingga 300 °C dan uniformitas panas ± 2,0%.',
      en: 'A 30-liter vertical forced-air drying oven featuring double-duct convection, temperatures up to 300 °C, and ±2.0% thermal uniformity.',
    },
    overview: [
      {
        id: 'Drying Oven LGL-30L adalah oven pengering listrik berkonfigurasi vertikal dengan kapasitas 30 liter yang dirancang untuk kebutuhan pemanasan suhu tinggi hingga 300 °C. Teknologi sirkulasi udara paksa saluran ganda (double duct forced convection) mendistribusikan udara panas secara seimbang ke seluruh ruang chamber.',
        en: 'The LGL-30L is a 30-liter vertical electric drying oven engineered for high-temperature laboratory heating up to 300 °C. Its double-duct forced-air convection system distributes heated airflow evenly across the entire chamber.',
      },
      {
        id: 'Menggunakan elemen pemanas tabung baja tahan karat (stainless steel heating tube) berarus 3,6 A pada AC 220V, LGL-30L mempertahankan fluktuasi suhu konstan ± 1 °C dan uniformitas ± 2,0% — menjadikannya pilihan andal untuk pengeringan presisi, uji ketahanan panas material, maupun sterilisasi panas kering.',
        en: 'Fitted with stainless steel tubular heaters rated at AC 220V / 3.6A, it holds ±1 °C constant fluctuation and ±2.0% uniformity — ideal for precision drying, thermal-resistance testing, and dry-heat sterilization.',
      },
    ],
    functions: [
      {
        id: 'Mengeringkan sampel laboratorium, bahan uji material, dan residu pengujian kadar air.',
        en: 'Dries laboratory specimens, material test pieces, and moisture-content samples.',
      },
      {
        id: 'Melakukan pemanasan suhu tinggi hingga 300 °C untuk curing dan pengujian stabilitas termal.',
        en: 'Provides high-temperature heating up to 300 °C for curing and thermal stability tests.',
      },
      {
        id: 'Mensterilkan peralatan gelas dan instrumen logam tahan panas dengan metode dry heat.',
        en: 'Sterilizes heat-resistant glassware and metal instruments via dry heat.',
      },
    ],
    advantages: [
      {
        title: { id: 'Suhu Maksimum Hingga 300 °C', en: 'High Temp. up to 300 °C' },
        desc: {
          id: 'Rentang suhu lebih tinggi (RT+10 °C – 300 °C) dibandingkan oven pengering standar 250 °C.',
          en: 'Extends thermal capability beyond standard 250 °C benchtop drying ovens.',
        },
      },
      {
        title: { id: 'Sirkulasi Double Duct Forced Air', en: 'Double-Duct Forced Convection' },
        desc: {
          id: 'Menghasilkan keseragaman suhu lebih rapat hingga ± 2,0% di seluruh area rak.',
          en: 'Delivers tighter ±2.0% temperature uniformity across all chamber zones.',
        },
      },
      {
        title: { id: 'Elemen Pemanas Stainless Steel', en: 'Stainless Steel Heaters' },
        desc: {
          id: 'Tahan korosi dan dirancang untuk siklus kerja suhu tinggi dengan arus rendah (3,6 A).',
          en: 'Corrosion-resistant tubular heaters built for sustained high-temperature cycling (3.6 A).',
        },
      },
    ],
    applications: [
      { id: 'Laboratorium kimia, material, dan polimer', en: 'Chemistry, materials, and polymer laboratories' },
      { id: 'Pengujian farmasi dan sterilisasi panas kering', en: 'Pharmaceutical testing and dry-heat sterilization' },
      { id: 'R&D elektronik dan kontrol mutu industri manufaktur', en: 'Electronics R&D and manufacturing QC units' },
    ],
    highlights: [
      { label: { id: 'Kapasitas', en: 'Volume' }, value: '30 Liter' },
      { label: { id: 'Rentang Suhu', en: 'Temp. Range' }, value: 'RT+10 ~ 300 °C' },
      { label: { id: 'Uniformitas', en: 'Uniformity' }, value: '± 2.0%' },
    ],
  },
];

