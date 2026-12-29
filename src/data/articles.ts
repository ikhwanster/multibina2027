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
];
