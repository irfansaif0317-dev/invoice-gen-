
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

const CreativeTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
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
    <div className="p-12 min-h-[297mm] bg-slate-50 flex flex-col">
      <div className="bg-white rounded-[3rem] shadow-sm p-12 border border-slate-100 flex-1 flex flex-col relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        
        <div className="flex justify-between items-start mb-20 relative">
          <div className="flex items-center gap-8">
            <div className="relative group no-print">
               <div className="w-20 h-20 flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-lg shadow-indigo-100">
                {data.company.logoUrl ? (
                  <img 
                    src={data.company.logoUrl} 
                    alt="Logo" 
                    className="max-w-full max-h-full w-auto h-auto object-contain block"
                  />
                ) : (
                  <span className="text-white font-black text-3xl">{data.company.name.charAt(0)}</span>
                )}
              </div>
              <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity rounded-3xl">
                <Camera className="text-white" size={20} />
                <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
              </label>
            </div>
            <div className="space-y-1">
              <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} className="text-2xl font-black text-slate-800 tracking-tight" />
              <div className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] space-y-0.5">
                <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
                <div className="flex gap-4 mt-2">
                  <span><Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} className="inline text-indigo-600" /></span>
                  <span><Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} className="inline text-indigo-600" /></span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <Editable value={data.type} onChange={(v) => onChange({ type: v as any })} className="text-7xl font-black text-indigo-600 tracking-tighter" />
            <div className="mt-4 flex justify-end gap-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">
              <span>Ref: {data.invoiceNo}</span>
              <span>Date: {data.date}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 mb-16">
          <div className="p-10 bg-slate-50/50 rounded-[2.5rem] border border-slate-100/50">
            <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.25em] mb-6">Client Information</h4>
            <div className="space-y-2">
              <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-2xl font-bold text-slate-800" />
              <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-slate-500 text-sm leading-relaxed" />
            </div>
          </div>
          <div className="p-10 bg-indigo-50/30 rounded-[2.5rem] border border-indigo-100/50 grid grid-cols-2 gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <div><span className="block mb-2 text-indigo-600">Sales Lead</span> <Editable value={data.salesperson} onChange={(v) => onChange({ salesperson: v })} className="text-slate-800 text-xs" /></div>
            <div><span className="block mb-2 text-indigo-600">Ship Method</span> <Editable value={data.shipVia} onChange={(v) => onChange({ shipVia: v })} className="text-slate-800 text-xs" /></div>
            <div><span className="block mb-2 text-indigo-600">Payment Terms</span> <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="text-slate-800 text-xs" /></div>
            <div><span className="block mb-2 text-indigo-600">Ship Date</span> <Editable value={data.shipDate} onChange={(v) => onChange({ shipDate: v })} className="text-slate-800 text-xs" /></div>
          </div>
        </div>

        <div className="flex-1">
          <table className="w-full">
            <thead>
              <tr className="text-left text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] border-b border-slate-100">
                <th className="pb-8 px-6">PART #</th>
                <th className="pb-8 px-6 w-1/2">DESCRIPTION</th>
                <th className="pb-8 px-6 text-right">TOTAL PRICE</th>
                <th className="w-10 no-print"></th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, idx) => (
                <tr key={item.id} className="group hover:bg-slate-50/50 transition-all rounded-2xl overflow-hidden">
                  <td className="py-8 px-6"><span className="text-sm font-bold text-slate-800 tracking-tight">{item.partNo}</span></td>
                  <td className="py-8 px-6">
                    <Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline className="text-sm text-slate-500 leading-relaxed" />
                    <div className="text-[10px] font-bold text-slate-300 mt-2 uppercase">Unit Qty: {item.qty}</div>
                  </td>
                  <td className="py-8 px-6 text-right">
                    <span className="text-base font-black text-slate-900 tracking-tight">
                      {item.price === 'Included' ? 'INCLUDED' : `$${(item.qty * (typeof item.price === 'number' ? item.price : 0)).toLocaleString()}`}
                    </span>
                  </td>
                  <td className="py-8 text-right no-print">
                     <button onClick={() => onRemoveItem(item.id)} className="text-slate-200 hover:text-red-500 transition-colors p-2 rounded-xl hover:bg-red-50">
                        <Trash2 size={16} />
                      </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={onAddItem} className="mt-10 flex items-center gap-3 text-[11px] font-black text-indigo-600 hover:text-indigo-700 transition-colors no-print uppercase tracking-[0.2em] px-6 py-3 bg-indigo-50/50 rounded-2xl hover:bg-indigo-50">
            <Plus size={16} /> Add Item Line
          </button>
        </div>

        <div className="mt-20 flex justify-between items-end border-t-2 border-slate-100 pt-16">
          <div className="w-1/2 space-y-10">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.25em]">Notes</h4>
              <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline className="text-sm text-slate-500 italic leading-relaxed" />
            </div>
            <div className="pt-8 border-t border-slate-50">
              <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[10px] font-black text-indigo-300 uppercase tracking-[0.2em] leading-loose max-w-[320px]" />
            </div>
          </div>
          <div className="w-[340px] space-y-6">
            <div className="flex justify-between text-slate-400 font-bold text-[11px] uppercase tracking-widest"><span>SUBTOTAL</span> <span className="text-slate-900 font-black">${subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between text-slate-400 font-bold text-[11px] uppercase tracking-widest"><span>SHIPPING</span> <span className="text-slate-900 font-black">${data.freight.toLocaleString()}</span></div>
            <div className="flex justify-between items-center text-4xl font-black text-slate-900 pt-8 border-t border-slate-100">
              <span className="text-[11px] text-indigo-600 uppercase tracking-[0.3em] font-black">Grand Total</span>
              <span className="tracking-tighter">${total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
