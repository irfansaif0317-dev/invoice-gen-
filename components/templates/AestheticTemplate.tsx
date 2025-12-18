
import React from 'react';
import { InvoiceData, InvoiceItem } from '../../types';
import Editable from '../Editable';
import { Camera, Plus, Trash2 } from 'lucide-react';

interface Props {
  data: InvoiceData;
  onChange: (updates: Partial<InvoiceData>) => void;
  onItemChange: (index: number, updates: Partial<InvoiceItem>) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
}

const AestheticTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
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
    <div className="p-20 text-[#4a4238] min-h-[297mm] flex flex-col bg-[#fdfaf6] font-['Inter']">
      <div className="flex justify-between items-end mb-24 border-b border-[#e8dfd5] pb-12">
        <div className="space-y-8">
          <div className="relative group inline-block">
            <div className="w-40 h-16 flex items-center justify-start overflow-hidden opacity-90 transition-all group-hover:opacity-100">
              {data.company.logoUrl ? (
                <img src={data.company.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain block grayscale-[0.2]" />
              ) : (
                <div className="w-12 h-12 bg-[#d97d54] rounded-full" />
              )}
            </div>
            <label className="absolute inset-0 bg-[#4a4238]/10 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity no-print rounded">
              <Camera className="text-[#4a4238]" size={20} />
              <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
            </label>
          </div>
          <div className="space-y-1">
            <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} className="text-3xl font-serif font-bold italic tracking-tight" />
            <div className="text-[11px] text-[#9b8d7b] font-medium tracking-widest uppercase flex flex-col gap-1 mt-4">
              <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
              <div className="flex gap-4">
                <Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} />
                <span>•</span>
                <Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} />
              </div>
            </div>
          </div>
        </div>
        <div className="text-right space-y-4">
          <Editable value={data.type.toUpperCase()} onChange={(v) => onChange({ type: v as any })} className="text-8xl font-serif font-black text-[#e8dfd5]/50 leading-none absolute right-20 top-20 pointer-events-none" />
          <div className="relative z-10 space-y-2">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#d97d54]">Reference Document</p>
            <p className="text-2xl font-serif font-bold italic">No. {data.invoiceNo}</p>
            <p className="text-sm text-[#9b8d7b]">{data.date}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-12 mb-20">
        <div className="col-span-7 space-y-6">
          <h3 className="text-[10px] font-black text-[#d97d54] uppercase tracking-[0.3em]">Prepared For</h3>
          <div className="space-y-2">
            <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-4xl font-serif font-bold text-[#2d2a26]" />
            <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-base text-[#7c7369] leading-relaxed italic max-w-sm" />
          </div>
        </div>
        <div className="col-span-5 grid grid-cols-2 gap-8 text-[11px] font-medium uppercase tracking-wider text-[#9b8d7b]">
          <div className="space-y-2">
            <span className="text-[#d97d54] font-black text-[9px] block">Sales Exec</span>
            <Editable value={data.salesperson} onChange={(v) => onChange({ salesperson: v })} className="text-[#4a4238] border-b border-[#e8dfd5] pb-1" />
          </div>
          <div className="space-y-2">
            <span className="text-[#d97d54] font-black text-[9px] block">Terms</span>
            <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="text-[#4a4238] border-b border-[#e8dfd5] pb-1" />
          </div>
        </div>
      </div>

      <div className="flex-1">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#4a4238] text-[10px] font-black text-[#4a4238] uppercase tracking-[0.25em]">
              <th className="pb-6 text-left">Quantity</th>
              <th className="pb-6 text-left w-1/2">Product Description</th>
              <th className="pb-6 text-right">Value</th>
              <th className="w-10 no-print"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e8dfd5]">
            {data.items.map((item, idx) => (
              <tr key={item.id} className="group">
                <td className="py-10 text-lg font-serif italic text-[#d97d54]">{item.qty}</td>
                <td className="py-10 pr-12">
                  <div className="font-bold text-[#2d2a26] text-lg mb-1 tracking-tight">{item.partNo}</div>
                  <Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline className="text-[#7c7369] text-sm leading-relaxed" />
                </td>
                <td className="py-10 text-right font-serif font-bold text-xl text-[#2d2a26]">
                  {item.price === 'Included' ? '—' : `$${(item.qty * (typeof item.price === 'number' ? item.price : 0)).toLocaleString()}`}
                </td>
                <td className="py-10 text-right no-print">
                  <button onClick={() => onRemoveItem(item.id)} className="text-[#e8dfd5] hover:text-[#d97d54] transition-colors p-2">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={onAddItem} className="mt-12 flex items-center gap-3 text-[10px] font-black text-[#d97d54] hover:opacity-70 transition-opacity no-print uppercase tracking-[0.3em] border border-[#d97d54]/20 px-8 py-3 rounded-full italic font-serif">
          + Add New Entry
        </button>
      </div>

      <div className="mt-32 pt-16 border-t-2 border-[#e8dfd5] flex justify-between items-start">
        <div className="w-1/2 space-y-12">
          <div className="space-y-4">
            <h4 className="text-[10px] font-black text-[#d97d54] uppercase tracking-[0.3em]">Closing Statement</h4>
            <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline className="text-sm text-[#7c7369] italic leading-relaxed font-serif" />
          </div>
          <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[10px] font-bold text-[#9b8d7b] uppercase tracking-[0.2em] max-w-xs leading-loose" />
        </div>
        <div className="w-[340px] space-y-4 p-10 bg-[#f7f2ed] rounded-3xl">
          <div className="flex justify-between text-[#9b8d7b] text-[10px] font-black uppercase tracking-widest"><span>Net Value</span> <span className="text-[#4a4238] font-serif italic font-bold">${subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between text-[#9b8d7b] text-[10px] font-black uppercase tracking-widest pb-8 border-b border-[#e8dfd5]"><span>Logistics</span> <span className="text-[#4a4238] font-serif italic font-bold">${data.freight.toLocaleString()}</span></div>
          <div className="flex justify-between items-baseline pt-8">
            <span className="text-[10px] font-black text-[#d97d54] uppercase tracking-[0.4em]">Final Amount</span>
            <span className="text-6xl font-serif font-black tracking-tighter text-[#2d2a26]">${total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AestheticTemplate;
