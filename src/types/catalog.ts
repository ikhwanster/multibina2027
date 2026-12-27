export type Lang = 'id' | 'en';

export type DivisionId =
  | 'all'
  | 'civil'
  | 'scientific'
  | 'didactic'
  | 'environment'
  | 'industrial';

export type ClassificationFilter = 'all' | 'LOCAL' | 'IMPORT';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProductItem {
  no: number;
  sku: string;
  nama: string;
  division: Exclude<DivisionId, 'all'>;
  klasifikasi: 'LOCAL' | 'IMPORT';
  negara: string;
  harga: number;
  berat: number;
  fungsi: string;
  spec: string;
  standards: string[];
  image: string;
}

export interface QuoteItem {
  productId: number;
  quantity: number;
}

export interface InquiryRecord {
  id: string;
  submittedAt: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  itemsCount: number;
}

export interface ServiceItem {
  index: string;
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
  turnaround: LocalizedText;
}
