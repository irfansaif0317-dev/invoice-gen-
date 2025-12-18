
import React from 'react';
import { InvoiceData, InvoiceItem } from '../../types';
import Editable from '../Editable';
import { Plus, Trash2, Camera } from 'lucide-react';

interface Props {
  data: InvoiceData;
  onChange: (updates: Partial<InvoiceData>) => void;
  onItemChange: (index: number, updates: Partial<InvoiceItem>) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
}

const ModernTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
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
    <div className="p-12 text-slate-700 min-h-[297mm] flex flex-col bg-white">
      <div className="flex justify-between items-start mb-12">
        <div className="space-y-4">
          <div className="relative group inline-block mb-4">
            <div className="w-48 h-20 flex items-center justify-start overflow-hidden">
              {data.company.logoUrl ? (
                <img 
                  src={data.company.logoUrl} 
                  alt="Logo" 
                  className="max-w-full max-h-full w-auto h-auto object-contain block"
                />
              ) : (
                <div className="w-full h-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-slate-400 text-xs font-bold">
                  LOGO
                </div>
              )}
            </div>
            <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity no-print rounded-lg">
              <Camera className="text-white" size={20} />
              <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
            </label>
          </div>
          <div className="text-sm font-medium space-y-1">
            <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} className="text-xl font-bold text-slate-900" />
            <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
            <Editable value={data.company.address2} onChange={(v) => onChange({ company: { ...data.company, address2: v } })} />
            <div className="flex gap-4 text-slate-400 text-[11px] mt-4 font-bold uppercase tracking-wider">
              <span>TEL: <Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} className="inline text-slate-600" /></span>
              <span>FAX: <Editable value={data.company.fax} onChange={(v) => onChange({ company: { ...data.company, fax: v } })} className="inline text-slate-600" /></span>
              <span>E: <Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} className="inline text-slate-600" /></span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <Editable value={data.type.toUpperCase()} onChange={(v) => onChange({ type: v as any })} className="text-6xl font-black text-slate-900 tracking-tighter leading-none" />
          <div className="mt-8 space-y-2 text-sm">
            <div className="flex justify-end gap-6 border-b border-slate-100 pb-1">
              <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Date</span> 
              <Editable value={data.date} onChange={(v) => onChange({ date: v })} className="font-bold text-slate-900" />
            </div>
            <div className="flex justify-end gap-6 border-b border-slate-100 pb-1 pt-1">
              <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Ref No.</span> 
              <Editable value={data.invoiceNo} onChange={(v) => onChange({ invoiceNo: v })} className="font-bold text-slate-900" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mb-12 border-y border-slate-100 py-10">
        <div className="space-y-4">
          <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Bill To</h3>
          <div className="space-y-1">
            <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-2xl font-black text-slate-900 tracking-tight" />
            <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-sm text-slate-500 leading-relaxed max-w-[320px]" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 text-[11px] font-bold uppercase tracking-wider">
          <div className="space-y-1">
            <h3 className="text-slate-300 text-[9px] font-black">Terms</h3>
            <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="text-slate-800" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-300 text-[9px] font-black">Sales Rep</h3>
            <Editable value={data.salesperson} onChange={(v) => onChange({ salesperson: v })} className="text-slate-800" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-300 text-[9px] font-black">Ship Via</h3>
            <Editable value={data.shipVia} onChange={(v) => onChange({ shipVia: v })} className="text-slate-800" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-300 text-[9px] font-black">Ship Date</h3>
            <Editable value={data.shipDate} onChange={(v) => onChange({ shipDate: v })} className="text-slate-800" />
          </div>
        </div>
      </div>

      <div className="flex-1">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-400 uppercase text-[10px] font-black tracking-[0.15em] border-b border-slate-200">
              <th className="text-left pb-4 font-black">Qty</th>
              <th className="text-left pb-4 font-black">Part No.</th>
              <th className="text-left pb-4 w-1/2 font-black">Description</th>
              <th className="text-right pb-4 font-black">Price</th>
              <th className="text-right pb-4 font-black">Extended</th>
              <th className="w-10 no-print"></th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, idx) => (
              <tr key={item.id} className="group border-b border-slate-50">
                <td className="py-5"><Editable value={item.qty.toString()} onChange={(v) => onItemChange(idx, { qty: parseInt(v) || 0 })} className="font-bold text-slate-900" /></td>
                <td className="py-5"><Editable value={item.partNo} onChange={(v) => onItemChange(idx, { partNo: v })} className="font-mono text-xs text-blue-600 font-bold" /></td>
                <td className="py-5 pr-8"><Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline className="text-slate-600 leading-normal" /></td>
                <td className="py-5 text-right font-medium">
                  <Editable 
                    value={item.price === 'Included' ? 'Included' : item.price.toString()} 
                    onChange={(v) => onItemChange(idx, { price: v === 'Included' ? 'Included' : parseFloat(v.toString().replace(/[^0-9.]/g, '')) || 0 })} 
                    className="text-slate-900"
                  />
                </td>
                <td className="py-5 text-right font-black text-slate-900">
                  {item.price === 'Included' ? 'Included' : `$${(item.qty * (typeof item.price === 'number' ? item.price : 0)).toLocaleString()}`}
                </td>
                <td className="py-5 text-right no-print">
                  <button onClick={() => onRemoveItem(item.id)} className="text-slate-200 hover:text-red-500 transition-colors p-1 rounded hover:bg-red-50">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={onAddItem} className="mt-8 flex items-center gap-2 text-xs font-black text-blue-600 hover:text-blue-700 transition-colors no-print px-4 py-2 bg-blue-50/50 rounded-lg hover:bg-blue-50">
          <Plus size={14} /> ADD LINE ITEM
        </button>
      </div>

      <div className="mt-16 pt-10 border-t border-slate-100 flex justify-between items-start">
        <div className="w-1/2 space-y-6">
          <div className="space-y-2">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Notes & Instructions</h3>
            <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline className="text-sm text-slate-500 italic leading-relaxed" />
          </div>
          <div className="pt-6 border-t border-slate-50">
            <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[10px] text-slate-400 font-bold uppercase tracking-widest max-w-[320px]" />
          </div>
        </div>
        <div className="w-[300px] space-y-4">
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 tracking-widest">
            <span>SUBTOTAL</span>
            <span className="text-slate-900 text-sm font-black">${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 tracking-widest">
            <span>SHIPPING</span>
            <div className="flex items-center text-slate-900 text-sm font-black">
              $<Editable value={data.freight.toString()} onChange={(v) => onChange({ freight: parseFloat(v) || 0 })} className="w-20 text-right bg-transparent border-b border-dashed border-slate-200 focus:border-blue-600" />
            </div>
          </div>
          <div className="flex justify-between items-center pt-6 mt-4 border-t-4 border-slate-900">
            <span className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Total Due</span>
            <span className="text-3xl font-black text-blue-600 tracking-tighter">${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;
