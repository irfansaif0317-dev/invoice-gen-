
export interface InvoiceItem {
  id: string;
  qty: number;
  partNo: string;
  description: string;
  price: number | 'Included';
}

export type TemplateType = 'MODERN' | 'CLASSIC' | 'BOLD' | 'CREATIVE' | 'MINIMAL' | 'NEON' | 'AESTHETIC' | 'GLASSMOUR';

export interface CompanyInfo {
  name: string;
  address1: string;
  address2: string;
  phone: string;
  fax: string;
  email: string;
  logoUrl?: string;
  remitAddress: string;
}

export interface ClientInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface InvoiceData {
  id: string;
  invoiceNo: string;
  date: string;
  poNo: string;
  creditTerms: string;
  salesperson: string;
  shipVia: string;
  shipDate: string;
  client: ClientInfo;
  company: CompanyInfo;
  items: InvoiceItem[];
  freight: number;
  taxRate: number;
  template: TemplateType;
  updatedAt: string;
  notes: string;
  type: 'Quote' | 'Invoice';
}
