
import React from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
  className?: string;
  multiline?: boolean;
}

const Editable: React.FC<Props> = ({ value, onChange, className = '', multiline = false }) => {
  return (
    <div
      contentEditable
      suppressContentEditableWarning
      className={`outline-none hover:bg-blue-50/50 focus:bg-blue-50 transition-colors cursor-text whitespace-pre-wrap ${className}`}
      onBlur={(e) => onChange(e.currentTarget.innerText)}
      onKeyDown={(e) => {
        if (!multiline && e.key === 'Enter') {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
    >
      {value}
    </div>
  );
};

export default Editable;
