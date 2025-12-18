
import React from 'react';
import { InvoiceData, InvoiceItem } from '../../types';
import Editable from '../Editable';
import { Camera } from 'lucide-react';

interface Props {
  data: InvoiceData;
  onChange: (updates: Partial<InvoiceData>) => void;
  onItemChange: (index: number, updates: Partial<InvoiceItem>) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
}

const ClassicTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
  const subtotal = data.items.reduce((acc, item) => acc + (typeof item.price === 'number' ? item.price * item.qty : 0), 0);
  const total = subtotal + data.freight;

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ company: { ...data.company, logoUrl: reader.result as string } });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-16 text-slate-900 min-h-full font-serif flex flex-col">
      <div className="border-b-4 border-double border-slate-900 pb-10 mb-10 flex justify-between items-start">
        <div className="flex gap-10 items-start">
          <div className="relative group inline-block no-print">
            {data.company.logoUrl ? (
              <img 
                src={data.company.logoUrl} 
                alt="Logo" 
                className="max-w-[140px] max-h-[100px] w-auto h-auto block grayscale"
              />
            ) : (
              <div className="w-24 h-24 bg-slate-50 border border-slate-200 rounded flex items-center justify-center text-slate-300 text-[10px] font-bold">
                LOGO
              </div>
            )}
            <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity rounded no-print">
              <Camera className="text-white" size={20} />
              <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
            </label>
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-3">
              <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} />
            </h1>
            <div className="text-sm space-y-1 font-sans text-slate-600">
              <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
              <Editable value={data.company.address2} onChange={(v) => onChange({ company: { ...data.company, address2: v } })} />
              <div className="flex flex-wrap gap-x-6 gap-y-1 mt-4 font-bold text-[10px] uppercase tracking-wider text-slate-400">
                <span>Phone: <Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} className="inline text-slate-600" /></span>
                <span>Fax: <Editable value={data.company.fax} onChange={(v) => onChange({ company: { ...data.company, fax: v } })} className="inline text-slate-600" /></span>
                <span>Email: <Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} className="inline text-slate-600" /></span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-right">
          <Editable value={data.type.toUpperCase()} onChange={(v) => onChange({ type: v as any })} className="text-5xl font-black tracking-[0.2em] border-4 border-slate-900 px-6 py-3 block leading-none" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-16 mb-12 font-sans">
        <div className="p-8 bg-slate-50 border border-slate-200 rounded">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Customer Details</h3>
          <div className="space-y-3">
            <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-xl font-black" />
            <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-sm leading-relaxed text-slate-600" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="border border-slate-200 p-4 rounded"><span className="text-slate-400 font-black text-[9px] uppercase block mb-1">Issue Date</span> <Editable value={data.date} onChange={(v) => onChange({ date: v })} className="font-bold text-base" /></div>
          <div className="border border-slate-200 p-4 rounded"><span className="text-slate-400 font-black text-[9px] uppercase block mb-1">Ref #</span> <Editable value={data.invoiceNo} onChange={(v) => onChange({ invoiceNo: v })} className="font-bold text-base" /></div>
          <div className="border border-slate-200 p-4 rounded"><span className="text-slate-400 font-black text-[9px] uppercase block mb-1">Terms</span> <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="font-bold" /></div>
          <div className="border border-slate-200 p-4 rounded"><span className="text-slate-400 font-black text-[9px] uppercase block mb-1">PO Number</span> <Editable value={data.poNo} onChange={(v) => onChange({ poNo: v })} className="font-bold" /></div>
        </div>
      </div>

      <table className="w-full font-sans mb-10">
        <thead>
          <tr className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em]">
            <th className="py-4 px-6 text-left">Qty</th>
            <th className="py-4 px-6 text-left w-1/2">Item Description</th>
            <th className="py-4 px-6 text-right">Rate</th>
            <th className="py-4 px-6 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {data.items.map((item, idx) => (
            <tr key={item.id} className="border-b border-slate-200">
              <td className="py-6 px-6 font-bold">{item.qty}</td>
              <td className="py-6 px-6">
                <div className="font-bold text-slate-900">{item.partNo}</div>
                <Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline className="text-slate-500 mt-1" />
              </td>
              <td className="py-6 px-6 text-right font-medium">
                <Editable value={item.price === 'Included' ? 'Included' : item.price.toString()} onChange={(v) => onItemChange(idx, { price: v === 'Included' ? 'Included' : parseFloat(v) || 0 })} />
              </td>
              <td className="py-6 px-6 text-right font-black text-slate-900">{item.price === 'Included' ? 'Included' : `$${(item.qty * item.price).toLocaleString()}`}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-auto flex justify-between pt-12 border-t border-slate-200 font-sans">
        <div className="w-1/2 space-y-6">
          <div className="text-xs text-slate-500 italic">
            <p className="mb-2 font-black uppercase not-italic text-slate-400 text-[10px] tracking-widest">Additional Notes</p>
            <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline />
          </div>
          <div className="pt-6">
            <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[10px] font-black text-slate-400 uppercase tracking-widest" />
          </div>
        </div>
        <div className="w-[280px] text-sm font-bold">
          <div className="flex justify-between py-3 border-b border-slate-100"><span className="text-slate-400">SUBTOTAL</span> <span>${subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between py-3 border-b border-slate-100"><span className="text-slate-400">FREIGHT</span> <span>${data.freight.toLocaleString()}</span></div>
          <div className="flex justify-between py-6 text-2xl font-black border-b-8 border-double border-slate-900"><span>TOTAL DUE</span> <span>${total.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
};

export default ClassicTemplate;
