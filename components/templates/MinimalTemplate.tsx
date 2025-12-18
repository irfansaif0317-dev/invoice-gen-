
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

const MinimalTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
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
    <div className="p-24 text-slate-950 min-h-[297mm] flex flex-col tracking-tight font-light bg-white">
      <div className="flex justify-between items-start mb-32">
        <div className="space-y-8">
          <div className="relative group inline-block no-print">
            <div className="w-32 h-12 flex items-center justify-start overflow-hidden opacity-80 grayscale hover:grayscale-0 transition-all">
              {data.company.logoUrl ? (
                <img 
                  src={data.company.logoUrl} 
                  alt="Logo" 
                  className="max-w-full max-h-full w-auto h-auto object-contain block"
                />
              ) : (
                <div className="w-8 h-8 bg-slate-900 rounded-sm" />
              )}
            </div>
            <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity rounded no-print">
              <Camera className="text-white" size={12} />
              <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
            </label>
          </div>
          <div className="space-y-1">
            <div className="text-4xl font-bold tracking-tighter mb-4">
              <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} />
            </div>
            <div className="text-xs text-slate-400 font-medium space-y-1 tracking-wider uppercase">
              <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
              <Editable value={data.company.address2} onChange={(v) => onChange({ company: { ...data.company, address2: v } })} />
              <div className="flex gap-4 pt-4 text-[10px]">
                <span className="text-slate-900">P <Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} className="inline" /></span>
                <span className="text-slate-900">E <Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} className="inline" /></span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-right text-xs space-y-2 uppercase font-bold tracking-[0.2em] text-slate-300">
           <p>Doc <span className="text-slate-950 ml-2">#{data.invoiceNo}</span></p>
           <p>Issue <span className="text-slate-950 ml-2">{data.date}</span></p>
           <p className="pt-8 text-2xl text-slate-950 font-black tracking-tighter">{data.type}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-32 mb-32">
        <div className="space-y-6">
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-black">Recipient</p>
          <div className="space-y-2">
            <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-2xl font-bold text-slate-900" />
            <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-sm leading-loose text-slate-500 max-w-[280px]" />
          </div>
        </div>
        <div className="space-y-6">
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-black">Meta</p>
          <div className="grid grid-cols-2 gap-12 text-xs font-medium uppercase tracking-widest text-slate-400">
            <div><p className="mb-2">Sales Lead</p> <Editable value={data.salesperson} onChange={(v) => onChange({ salesperson: v })} className="text-slate-950 font-bold" /></div>
            <div><p className="mb-2">Terms</p> <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="text-slate-950 font-bold" /></div>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-slate-950/10 text-slate-300 font-black text-[10px] uppercase tracking-[0.25em]">
              <th className="pb-6 text-left">Description</th>
              <th className="pb-6 text-right">Qty</th>
              <th className="pb-6 text-right">Value</th>
              <th className="w-10 no-print"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-950/5">
            {data.items.map((item, idx) => (
              <tr key={item.id} className="group">
                <td className="py-10 pr-12">
                  <div className="font-bold text-slate-950 text-base">{item.partNo}</div>
                  <Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline className="text-slate-400 mt-2 text-xs leading-relaxed" />
                </td>
                <td className="py-10 text-right font-bold text-slate-400">{item.qty}</td>
                <td className="py-10 text-right font-black text-slate-950">
                  {item.price === 'Included' ? '—' : `$${(item.qty * (typeof item.price === 'number' ? item.price : 0)).toLocaleString()}`}
                </td>
                <td className="py-10 text-right no-print">
                   <button onClick={() => onRemoveItem(item.id)} className="text-slate-200 hover:text-slate-950 transition-colors p-2">
                    <Trash2 size={16} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={onAddItem} className="mt-10 flex items-center gap-3 text-[10px] font-black text-slate-300 hover:text-slate-950 transition-colors no-print uppercase tracking-[0.2em] border border-slate-100 px-6 py-2 rounded-full">
          <Plus size={14} /> Add Line
        </button>
      </div>

      <div className="mt-32 pt-16 border-t-2 border-slate-950/5 flex justify-between items-start">
        <div className="w-1/2 space-y-12">
           <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[10px] font-bold text-slate-300 uppercase tracking-widest max-w-xs leading-loose" />
           <div className="text-[10px] text-slate-300 italic">
              <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline />
           </div>
        </div>
        <div className="w-[300px] space-y-4">
          <div className="flex justify-between text-slate-300 text-[10px] font-black uppercase tracking-widest"><span>Subtotal</span> <span className="text-slate-950">${subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between text-slate-300 text-[10px] font-black uppercase tracking-widest pb-10"><span>Shipping</span> <span className="text-slate-950">${data.freight.toLocaleString()}</span></div>
          <div className="flex justify-between text-5xl font-black tracking-tighter pt-12 border-t-4 border-slate-950">
            <span className="text-[10px] uppercase tracking-[0.4em] self-start mt-2">Total</span>
            <span>${total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MinimalTemplate;
