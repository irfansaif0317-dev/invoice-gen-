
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

const BoldTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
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
    <div className="min-h-[297mm] flex flex-col bg-white overflow-hidden">
      <div className="bg-slate-900 text-white p-16">
        <div className="flex justify-between items-start">
          <div className="space-y-6">
            <div className="relative group inline-block no-print">
              <div className="w-48 h-16 flex items-center justify-start overflow-hidden">
                {data.company.logoUrl ? (
                  <img 
                    src={data.company.logoUrl} 
                    alt="Logo" 
                    className="max-w-full max-h-full w-auto h-auto object-contain brightness-0 invert"
                  />
                ) : (
                  <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center text-white/20 text-xs font-black">
                    LOGO
                  </div>
                )}
              </div>
              <label className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity rounded-lg">
                <Camera className="text-white" size={16} />
                <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
              </label>
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tighter uppercase leading-none mb-4">
                <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} className="bg-transparent text-white" />
              </h1>
              <div className="text-xs opacity-60 font-medium space-y-1">
                <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
                <Editable value={data.company.address2} onChange={(v) => onChange({ company: { ...data.company, address2: v } })} />
                <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10 mt-4">
                  <span>P: <Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} className="inline" /></span>
                  <span>F: <Editable value={data.company.fax} onChange={(v) => onChange({ company: { ...data.company, fax: v } })} className="inline" /></span>
                  <span>E: <Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} className="inline" /></span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
             <Editable value={data.type.toUpperCase()} onChange={(v) => onChange({ type: v as any })} className="text-7xl font-black text-blue-500 leading-none tracking-tighter" />
             <div className="mt-6 text-sm font-bold opacity-80 uppercase tracking-widest">
               No. {data.invoiceNo} / {data.date}
             </div>
          </div>
        </div>
      </div>

      <div className="p-16 flex-1 space-y-12">
        <div className="flex justify-between items-start">
          <div className="w-1/2">
            <h3 className="text-blue-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Invoice To</h3>
            <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-2" />
            <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-slate-500 font-medium leading-relaxed" />
          </div>
          <div className="flex gap-16">
            <div className="text-right">
              <h3 className="text-slate-300 font-black text-[10px] uppercase tracking-widest mb-2">Terms</h3>
              <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="font-bold text-slate-900" />
            </div>
            <div className="text-right">
              <h3 className="text-slate-300 font-black text-[10px] uppercase tracking-widest mb-2">Sales Rep</h3>
              <Editable value={data.salesperson} onChange={(v) => onChange({ salesperson: v })} className="font-bold text-slate-900" />
            </div>
          </div>
        </div>

        <div className="border-t-[6px] border-slate-900 pt-8">
           <table className="w-full text-sm">
             <thead>
               <tr className="text-left text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">
                 <th className="pb-6">ITEM / QTY</th>
                 <th className="pb-6 w-1/2 px-4">DESCRIPTION</th>
                 <th className="pb-6 text-right">UNIT PRICE</th>
                 <th className="pb-6 text-right">EXTENDED</th>
                 <th className="w-10 no-print"></th>
               </tr>
             </thead>
             <tbody className="divide-y divide-slate-100">
               {data.items.map((item, idx) => (
                 <tr key={item.id} className="group">
                   <td className="py-6">
                     <div className="font-black text-slate-900">{item.partNo}</div>
                     <div className="text-[11px] font-bold text-slate-400 mt-1">QTY: {item.qty}</div>
                   </td>
                   <td className="py-6 px-4 pr-12 text-slate-600 font-medium"><Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline /></td>
                   <td className="py-6 text-right font-bold text-slate-900">
                     {item.price === 'Included' ? '—' : `$${item.price.toLocaleString()}`}
                   </td>
                   <td className="py-6 text-right font-black text-slate-900">
                     {item.price === 'Included' ? 'FREE' : `$${(item.qty * (typeof item.price === 'number' ? item.price : 0)).toLocaleString()}`}
                   </td>
                   <td className="py-6 text-right no-print">
                      <button onClick={() => onRemoveItem(item.id)} className="text-slate-300 hover:text-red-500 transition-colors p-2">
                        <Trash2 size={16} />
                      </button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
           <button onClick={onAddItem} className="mt-8 flex items-center gap-2 text-[10px] font-black text-blue-600 hover:text-blue-700 transition-colors no-print uppercase tracking-widest px-4 py-2 border-2 border-blue-50 rounded-xl hover:bg-blue-50">
             <Plus size={14} /> Add Line Item
           </button>
        </div>

        <div className="flex justify-between items-end mt-auto">
           <div className="w-1/2 space-y-8">
             <div className="text-sm text-slate-400 font-medium italic">
               <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline />
             </div>
             <div className="pt-6 border-t border-slate-100">
               <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-loose" />
             </div>
           </div>
           <div className="w-[340px] space-y-4">
             <div className="flex justify-between text-slate-400 font-bold text-[11px] uppercase tracking-wider"><span>Subtotal</span> <span className="text-slate-900 font-black">${subtotal.toLocaleString()}</span></div>
             <div className="flex justify-between text-slate-400 font-bold text-[11px] uppercase tracking-wider"><span>Shipping</span> <span className="text-slate-900 font-black">${data.freight.toLocaleString()}</span></div>
             <div className="flex justify-between bg-blue-600 text-white p-8 rounded-[2rem] shadow-xl shadow-blue-100 transform translate-x-4">
               <span className="font-black text-sm uppercase tracking-widest">Total Amount</span>
               <span className="text-4xl font-black tracking-tighter">${total.toLocaleString()}</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BoldTemplate;
