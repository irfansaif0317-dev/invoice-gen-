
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

const NeonTemplate: React.FC<Props> = ({ data, onChange, onItemChange, onAddItem, onRemoveItem }) => {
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
    <div className="p-12 text-slate-300 min-h-[297mm] flex flex-col bg-slate-950 font-mono">
      <div className="flex justify-between items-start mb-16 relative">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/10 blur-3xl rounded-full" />
        <div className="space-y-6 relative z-10">
          <div className="relative group inline-block">
            <div className="w-48 h-20 flex items-center justify-start border border-slate-800 rounded-lg p-2 bg-slate-900/50 backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.1)]">
              {data.company.logoUrl ? (
                <img src={data.company.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain block brightness-125 saturate-150" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-cyan-500 text-[10px] font-bold tracking-widest">NEON_LABS</div>
              )}
            </div>
            <label className="absolute inset-0 bg-cyan-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity no-print rounded-lg">
              <Camera className="text-white" size={20} />
              <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
            </label>
          </div>
          <div className="text-[11px] space-y-1 text-slate-500">
            <Editable value={data.company.name} onChange={(v) => onChange({ company: { ...data.company, name: v } })} className="text-cyan-400 font-bold text-sm mb-2" />
            <Editable value={data.company.address1} onChange={(v) => onChange({ company: { ...data.company, address1: v } })} />
            <div className="flex gap-4 pt-2 text-cyan-500/50">
              <span>TEL: <Editable value={data.company.phone} onChange={(v) => onChange({ company: { ...data.company, phone: v } })} className="inline text-slate-400" /></span>
              <span>EMAIL: <Editable value={data.company.email} onChange={(v) => onChange({ company: { ...data.company, email: v } })} className="inline text-slate-400" /></span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <Editable value={data.type.toUpperCase()} onChange={(v) => onChange({ type: v as any })} className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 to-blue-600 italic tracking-tighter leading-none" />
          <div className="mt-8 space-y-2 text-[11px] font-bold">
            <div className="flex justify-end gap-4"><span className="text-slate-600">ID_REF</span> <Editable value={data.invoiceNo} onChange={(v) => onChange({ invoiceNo: v })} className="text-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.3)]" /></div>
            <div className="flex justify-end gap-4"><span className="text-slate-600">TIMESTAMP</span> <Editable value={data.date} onChange={(v) => onChange({ date: v })} className="text-cyan-500" /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mb-16 border-y border-slate-900 py-12">
        <div className="space-y-4">
          <h3 className="text-[10px] font-bold text-pink-500 uppercase tracking-[0.3em]">Target_Entity</h3>
          <div className="space-y-2">
            <Editable value={data.client.name} onChange={(v) => onChange({ client: { ...data.client, name: v } })} className="text-2xl font-black text-white tracking-widest" />
            <Editable value={data.client.address} onChange={(v) => onChange({ client: { ...data.client, address: v } })} multiline className="text-sm text-slate-500 leading-relaxed font-sans" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-6 text-[10px] font-bold">
          <div className="border-l border-cyan-500/30 pl-4 space-y-1">
            <span className="text-slate-600 uppercase">Credit_Line</span>
            <Editable value={data.creditTerms} onChange={(v) => onChange({ creditTerms: v })} className="text-slate-300" />
          </div>
          <div className="border-l border-cyan-500/30 pl-4 space-y-1">
            <span className="text-slate-600 uppercase">Operator</span>
            <Editable value={data.salesperson} onChange={(v) => onChange({ salesperson: v })} className="text-slate-300" />
          </div>
          <div className="border-l border-cyan-500/30 pl-4 space-y-1">
            <span className="text-slate-600 uppercase">Route</span>
            <Editable value={data.shipVia} onChange={(v) => onChange({ shipVia: v })} className="text-slate-300" />
          </div>
          <div className="border-l border-cyan-500/30 pl-4 space-y-1">
            <span className="text-slate-600 uppercase">Eta_Date</span>
            <Editable value={data.shipDate} onChange={(v) => onChange({ shipDate: v })} className="text-slate-300" />
          </div>
        </div>
      </div>

      <div className="flex-1">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-slate-600 uppercase tracking-[0.2em] border-b border-slate-900">
              <th className="text-left pb-4">QTY</th>
              <th className="text-left pb-4">SYSTEM_ID</th>
              <th className="text-left pb-4 w-1/2">DATA_STREAM_DESC</th>
              <th className="text-right pb-4">VAL_UNIT</th>
              <th className="text-right pb-4">TOTAL_VAL</th>
              <th className="w-10 no-print"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900/50">
            {data.items.map((item, idx) => (
              <tr key={item.id} className="group hover:bg-slate-900/30">
                <td className="py-6 text-cyan-500"><Editable value={item.qty.toString()} onChange={(v) => onItemChange(idx, { qty: parseInt(v) || 0 })} /></td>
                <td className="py-6 font-bold text-white"><Editable value={item.partNo} onChange={(v) => onItemChange(idx, { partNo: v })} /></td>
                <td className="py-6 pr-8 text-slate-400 font-sans"><Editable value={item.description} onChange={(v) => onItemChange(idx, { description: v })} multiline /></td>
                <td className="py-6 text-right font-medium text-slate-500">
                  <Editable value={item.price === 'Included' ? 'INC' : item.price.toString()} onChange={(v) => onItemChange(idx, { price: v === 'INC' ? 'Included' : parseFloat(v.replace(/[^0-9.]/g, '')) || 0 })} />
                </td>
                <td className="py-6 text-right font-bold text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                  {item.price === 'Included' ? 'INC' : `$${(item.qty * (typeof item.price === 'number' ? item.price : 0)).toLocaleString()}`}
                </td>
                <td className="py-6 text-right no-print">
                  <button onClick={() => onRemoveItem(item.id)} className="text-slate-800 hover:text-pink-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={onAddItem} className="mt-8 flex items-center gap-2 text-[10px] font-black text-cyan-500 hover:text-cyan-400 transition-colors no-print border border-cyan-500/20 px-4 py-2 rounded uppercase tracking-widest bg-cyan-500/5">
          <Plus size={14} /> append_data_row
        </button>
      </div>

      <div className="mt-20 pt-12 border-t border-slate-900 flex justify-between items-end">
        <div className="w-1/2 space-y-8">
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">Transmission_Notes</h3>
            <Editable value={data.notes} onChange={(v) => onChange({ notes: v })} multiline className="text-xs text-slate-500 italic font-sans" />
          </div>
          <Editable value={data.company.remitAddress} onChange={(v) => onChange({ company: { ...data.company, remitAddress: v } })} className="text-[9px] text-slate-700 uppercase tracking-widest font-sans" />
        </div>
        <div className="w-[340px] space-y-4 p-8 bg-slate-900/50 rounded-2xl border border-slate-800 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <div className="flex justify-between text-[11px] font-bold text-slate-600"><span>SUB_NET</span> <span className="text-slate-300">${subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between text-[11px] font-bold text-slate-600"><span>TRANS_COST</span> <span className="text-slate-300">${data.freight.toLocaleString()}</span></div>
          <div className="flex justify-between items-center pt-6 mt-4 border-t border-slate-800">
            <span className="text-xs font-black text-cyan-500 uppercase tracking-widest">Total_Liability</span>
            <span className="text-4xl font-black text-pink-500 shadow-glow italic">${total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeonTemplate;
