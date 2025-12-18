
import React, { useState, useEffect, useRef } from 'react';
import { Download, Plus, Save, History, Layout, FileText, Trash2, CheckCircle2, Loader2, Zap, Palette, GlassWater } from 'lucide-react';
import { InvoiceData, TemplateType } from './types';
import { DEFAULT_INVOICE } from './constants';
import InvoiceRenderer from './components/InvoiceRenderer';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

const App: React.FC = () => {
  const [invoice, setInvoice] = useState<InvoiceData>(DEFAULT_INVOICE);
  const [history, setHistory] = useState<InvoiceData[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('invoice_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const updateInvoice = (updates: Partial<InvoiceData>) => {
    setInvoice(prev => ({ ...prev, ...updates, updatedAt: new Date().toISOString() }));
  };

  const handleSave = () => {
    setIsSaving(true);
    const newHistory = [invoice, ...history.filter(h => h.id !== invoice.id)].slice(0, 50);
    setHistory(newHistory);
    localStorage.setItem('invoice_history', JSON.stringify(newHistory));
    setTimeout(() => setIsSaving(false), 800);
  };

  const handleDownload = async () => {
    if (!invoiceRef.current || isGenerating) return;
    
    setIsGenerating(true);
    try {
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const element = invoiceRef.current;
      
      const canvas = await html2canvas(element, {
        scale: 2, 
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.querySelector('.invoice-canvas') as HTMLElement;
          if (clonedElement) {
            clonedElement.style.transform = 'none';
            clonedElement.style.margin = '0';
            
            const gradientText = clonedElement.querySelectorAll('.text-transparent.bg-clip-text');
            gradientText.forEach(el => {
              (el as HTMLElement).style.background = 'none';
              (el as HTMLElement).style.webkitBackgroundClip = 'initial';
              (el as HTMLElement).style.color = (el as HTMLElement).classList.contains('from-cyan-400') ? '#06b6d4' : '#4f46e5';
            });

            const noPrint = clonedElement.querySelectorAll('.no-print');
            noPrint.forEach(el => (el as HTMLElement).style.display = 'none');
          }
        }
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const imgWidth = 210; 
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
      pdf.save(`${invoice.type}_${invoice.invoiceNo}.pdf`);
    } catch (error) {
      console.error("PDF Export error:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const createNew = () => {
    const newInv = { 
      ...DEFAULT_INVOICE, 
      id: Date.now().toString(), 
      invoiceNo: (120000 + Math.floor(Math.random() * 9999)).toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setInvoice(newInv);
  };

  const loadFromHistory = (item: InvoiceData) => {
    setInvoice(item);
    setShowHistory(false);
  };

  const deleteFromHistory = (id: string) => {
    const newHistory = history.filter(h => h.id !== id);
    setHistory(newHistory);
    localStorage.setItem('invoice_history', JSON.stringify(newHistory));
  };

  const templates: { id: TemplateType; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'MODERN', label: 'Modern', icon: <Layout size={16} />, color: 'bg-blue-500' },
    { id: 'CLASSIC', label: 'Classic', icon: <FileText size={16} />, color: 'bg-slate-700' },
    { id: 'BOLD', label: 'Bold', icon: <Zap size={16} />, color: 'bg-orange-500' },
    { id: 'CREATIVE', label: 'Creative', icon: <Palette size={16} />, color: 'bg-indigo-500' },
    { id: 'MINIMAL', label: 'Minimal', icon: <Layout size={16} />, color: 'bg-slate-300' },
    { id: 'NEON', label: 'Neon', icon: <Zap size={16} />, color: 'bg-cyan-500' },
    { id: 'AESTHETIC', label: 'Aesthetic', icon: <Palette size={16} />, color: 'bg-rose-400' },
    { id: 'GLASSMOUR', label: 'Glassmour', icon: <GlassWater size={16} />, color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen flex bg-slate-100 font-['Inter']">
      <div className="w-80 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 no-print z-20">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <FileText size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">InvoiceStudio</h1>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8">
          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-1">
              <button onClick={createNew} className="flex items-center gap-3 w-full p-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors group">
                <Plus size={18} className="text-blue-600 group-hover:scale-110 transition-transform" /> New Document
              </button>
              <button onClick={handleSave} className="flex items-center gap-3 w-full p-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors group">
                {isSaving ? <CheckCircle2 size={18} className="text-green-500" /> : <Save size={18} className="text-blue-600 group-hover:scale-110 transition-transform" />}
                {isSaving ? 'Saved!' : 'Save History'}
              </button>
              <button 
                onClick={handleDownload} 
                disabled={isGenerating}
                className={`flex items-center gap-3 w-full p-3 text-sm font-medium text-white rounded-lg shadow-md transition-all transform active:scale-95 mt-2 ${isGenerating ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:shadow-blue-200'}`}
              >
                {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                {isGenerating ? 'Rendering...' : 'Download PDF'}
              </button>
              <button onClick={() => setShowHistory(!showHistory)} className="flex items-center gap-3 w-full p-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors group">
                <History size={18} className="text-blue-600 group-hover:scale-110 transition-transform" /> History ({history.length})
              </button>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Select Template</h3>
            <div className="grid grid-cols-1 gap-2">
              {templates.map(t => (
                <button
                  key={t.id}
                  onClick={() => updateInvoice({ template: t.id })}
                  className={`p-3 text-sm font-medium rounded-xl border-2 transition-all flex items-center gap-3 relative overflow-hidden group ${
                    invoice.template === t.id ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-50 text-slate-500 hover:border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${t.color} group-hover:scale-110 transition-transform`}>
                    {t.icon}
                  </div>
                  {t.label}
                  {t.id === 'NEON' || t.id === 'GLASSMOUR' ? <span className="absolute -right-6 top-1 bg-yellow-400 text-[8px] px-8 py-0.5 rotate-45 text-black font-black">HOT</span> : null}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Document Type</h3>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => updateInvoice({ type: 'Quote' })}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${invoice.type === 'Quote' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
              >QUOTE</button>
              <button 
                onClick={() => updateInvoice({ type: 'Invoice' })}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${invoice.type === 'Invoice' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
              >INVOICE</button>
            </div>
          </section>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto p-12 flex justify-center bg-slate-200 items-start">
        <div 
          ref={invoiceRef} 
          className="invoice-canvas bg-white shadow-2xl relative transition-all duration-300 transform scale-[0.8] origin-top md:scale-100"
        >
          <InvoiceRenderer 
            data={invoice} 
            onChange={updateInvoice} 
          />
        </div>
      </main>

      {showHistory && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end no-print" onClick={() => setShowHistory(false)}>
          <div className="w-96 bg-white h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right duration-300" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Document History</h2>
              <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {history.length === 0 ? (
                <div className="text-center py-20 text-slate-400">
                  <History size={48} className="mx-auto mb-4 opacity-10" />
                  <p>No saved documents yet.</p>
                </div>
              ) : (
                history.map((h) => (
                  <div key={h.id} className="group p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all cursor-pointer relative">
                    <div onClick={() => loadFromHistory(h)}>
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-bold text-blue-600">{h.type.toUpperCase()} #{h.invoiceNo}</span>
                        <span className="text-[10px] text-slate-400">{new Date(h.updatedAt).toLocaleDateString()}</span>
                      </div>
                      <h4 className="font-semibold text-slate-800 truncate">{h.client.name}</h4>
                      <div className="text-xs text-slate-500 mt-1">Total: ${h.items.reduce((acc, item) => acc + (typeof item.price === 'number' ? item.price * item.qty : 0), 0) + h.freight}</div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteFromHistory(h.id); }}
                      className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
