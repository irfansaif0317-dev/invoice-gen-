
import React from 'react';
import { InvoiceData, InvoiceItem } from '../types';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import BoldTemplate from './templates/BoldTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import NeonTemplate from './templates/NeonTemplate';
import AestheticTemplate from './templates/AestheticTemplate';
import GlassTemplate from './templates/GlassTemplate';

interface Props {
  data: InvoiceData;
  onChange: (updates: Partial<InvoiceData>) => void;
}

const InvoiceRenderer: React.FC<Props> = ({ data, onChange }) => {
  const handleItemChange = (index: number, updates: Partial<InvoiceItem>) => {
    const newItems = [...data.items];
    newItems[index] = { ...newItems[index], ...updates };
    onChange({ items: newItems });
  };

  const addItem = () => {
    onChange({
      items: [
        ...data.items,
        { id: Date.now().toString(), qty: 1, partNo: '', description: '', price: 0 }
      ]
    });
  };

  const removeItem = (id: string) => {
    onChange({ items: data.items.filter(i => i.id !== id) });
  };

  const templateProps = {
    data,
    onChange,
    onItemChange: handleItemChange,
    onAddItem: addItem,
    onRemoveItem: removeItem
  };

  switch (data.template) {
    case 'MODERN': return <ModernTemplate {...templateProps} />;
    case 'CLASSIC': return <ClassicTemplate {...templateProps} />;
    case 'BOLD': return <BoldTemplate {...templateProps} />;
    case 'CREATIVE': return <CreativeTemplate {...templateProps} />;
    case 'MINIMAL': return <MinimalTemplate {...templateProps} />;
    case 'NEON': return <NeonTemplate {...templateProps} />;
    case 'AESTHETIC': return <AestheticTemplate {...templateProps} />;
    case 'GLASSMOUR': return <GlassTemplate {...templateProps} />;
    default: return <ModernTemplate {...templateProps} />;
  }
};

export default InvoiceRenderer;
