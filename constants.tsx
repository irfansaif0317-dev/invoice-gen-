
import { InvoiceData } from './types';

export const DEFAULT_INVOICE: InvoiceData = {
  id: 'initial-id-1',
  invoiceNo: '120226',
  date: '2025-12-18',
  poNo: '',
  creditTerms: 'Prepaid',
  salesperson: 'Troy Bacon',
  shipVia: 'TBD',
  shipDate: 'TBD',
  type: 'Quote',
  company: {
    name: 'ArmorThane USA Inc.',
    address1: 'Make Checks Payable to: ArmorThane USA Inc.',
    address2: 'Springfield, MO 65803',
    remitAddress: 'Remit Payment to: 2660 North Eastgate Ave, Springfield, MO 65803',
    phone: '1.417.831.5090',
    fax: '1.417.831.4397',
    email: 'accounts@armorthane.com',
    logoUrl: 'https://picsum.photos/seed/armor/200/80',
  },
  client: {
    name: 'Central Body RV',
    address: '4682 Leavenworth St,\nOmaha, NE 68106',
    phone: '816-935-0248',
    email: 'chris@centralbody.com',
  },
  items: [
    { id: 'i1', qty: 1, partNo: 'SYS109b', description: 'PMC PHX-2 High Pressure Proportioner system, spray gun, feed pumps, drum desiccant, 100ft insulated lineset, 10ft Whip Hose, etc.', price: 44000 },
    { id: 'i2', qty: 1, partNo: 'POL107', description: 'ArmorDeck TopCoat White', price: 'Included' },
    { id: 'i3', qty: 1, partNo: 'POL164', description: 'ArmorSeal 100AL Drum Set', price: 4400 },
    { id: 'i4', qty: 1, partNo: 'PKG201', description: 'Safety and Supply package', price: 'Included' },
    { id: 'i5', qty: 1, partNo: 'PKG202', description: 'Prep and Finish Package', price: 'Included' },
    { id: 'i6', qty: 1, partNo: 'TRA', description: 'On Site Training in Kansas with ArmorThane Tech', price: 'Included' },
  ],
  freight: 600,
  taxRate: 0,
  template: 'MODERN',
  updatedAt: new Date().toISOString(),
  notes: '2 Day shipping. We appreciate this opportunity to present you with this quote.',
};
