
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

const GlassTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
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
    <div className="min-h-[297mm] flex flex-col p-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
      {/* Mesh Orbs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-white/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-blue-400/30 blur-[100px] rounded-full" />

      <div className="flex-1 flex flex-col bg-white/10 backdrop-blur-2xl rounded-[3rem] border border-white/20 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] p-12 text-white overflow-hidden">
        <div className="flex justify-between items-start mb-16 relative">
          <div className="space-y-6">
            <div className="relative group inline-block">
              <div className="w-44 h-16 flex items-center justify-start overflow-hidden bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                {data.company.logoUrl ? (
                  <img src={data.company.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain block brightness-110 contrast-125" />
                ) : (
                  <div className="w-8 h-8 bg-white/40 rounded-lg animate-pulse" />
                )}
              </div>
              <label className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity no-print rounded-2xl">
                <Camera className="text-white" size={20} />
                <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
              </label>
            </div>
            <div className="space-y-1">
              <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} className="text-2xl font-black tracking-tight" />
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
                <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
                <div className="flex gap-4 mt-2">
                  <Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} />
                  <Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} />
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <Editable value={data.type.toUpperCase()} onChange={(v) => onChange({ type: v as any })} className="text-7xl font-black italic tracking-tighter opacity-10 absolute -right-4 -top-8 pointer-events-none" />
            <div className="relative z-10 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 shadow-lg">
              <p className="text-[9px] font-black uppercase tracking-[0.4em] mb-1 opacity-50">Document State</p>
              <div className="flex items-center justify-end gap-3 text-lg font-black">
                <span className="text-xs opacity-50 font-medium tracking-widest">#{data.invoiceNo}</span>
                <span className="w-1 h-1 bg-white/40 rounded-full" />
                <span className="text-xs font-bold">{data.date}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 mb-16">
          <div className="p-8 bg-black/10 backdrop-blur-md rounded-[2.5rem] border border-white/5 space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Recipient Data</h3>
            <div className="space-y-2">
              <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-3xl font-black tracking-tight" />
              <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-sm opacity-60 leading-relaxed font-medium" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-[10px] font-black uppercase tracking-widest">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/5 flex flex-col justify-between">
              <span className="opacity-40 block mb-4">Terms</span>
              <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="text-xs" />
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/5 flex flex-col justify-between">
              <span className="opacity-40 block mb-4">Ship Via</span>
              <Editable value={data.shipVia} onChange={(v) => onChange({ shipVia: v })} className="text-xs" />
            </div>
          </div>
        </div>

        <div className="flex-1">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-black uppercase tracking-[0.2em] opacity-40">
                <th className="pb-6 text-left">Quantity</th>
                <th className="pb-6 text-left w-1/2">Line Description</th>
                <th className="pb-6 text-right">Value</th>
                <th className="w-10 no-print"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.items.map((item, idx) => (
                <tr key={item.id} className="group hover:bg-white/5 transition-all">
                  <td className="py-8"><span className="p-3 bg-white/10 rounded-xl font-black text-xs">{item.qty}</span></td>
                  <td className="py-8 pr-12">
                    <div className="font-black text-lg mb-1">{item.partNo}</div>
                    <Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline className="text-xs opacity-60 leading-relaxed" />
                  </td>
                  <td className="py-8 text-right font-black text-xl">
                    {item.price === 'Included' ? '—' : `$${(item.qty * (typeof item.price === 'number' ? item.price : 0)).toLocaleString()}`}
                  </td>
                  <td className="py-8 text-right no-print">
                    <button onClick={() => onRemoveItem(item.id)} className="text-white/20 hover:text-white transition-colors p-2">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={onAddItem} className="mt-12 flex items-center gap-3 text-[10px] font-black hover:bg-white/10 transition-all no-print uppercase tracking-[0.2em] border border-white/20 px-8 py-4 rounded-2xl bg-white/5">
            <Plus size={16} /> + Insert Record
          </button>
        </div>

        <div className="mt-20 pt-16 border-t border-white/10 flex justify-between items-end">
          <div className="w-1/2 space-y-12">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Addendum</h4>
              <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline className="text-sm opacity-60 italic leading-relaxed" />
            </div>
            <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-30 leading-loose max-w-xs" />
          </div>
          <div className="w-[380px] space-y-6 p-10 bg-black/20 backdrop-blur-xl rounded-[3rem] border border-white/10 shadow-2xl">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-40"><span>Sub_Total</span> <span>${subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest pb-8 border-b border-white/5"><span>Logistics</span> <span>${data.freight.toLocaleString()}</span></div>
            <div className="flex justify-between items-center pt-6">
              <span className="text-[11px] font-black uppercase tracking-[0.5em] text-blue-400">Net Due</span>
              <span className="text-5xl font-black tracking-tighter text-white drop-shadow-lg">${total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlassTemplate;
