import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface BarraPesquisaProps {
  onSearch: (termo: string) => void;
  buttonClassName?: string;
}

export function BarraPesquisaTopo({
  onSearch,
  buttonClassName = '',
}: BarraPesquisaProps) {
  const [termo, setTermo] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(termo);
  };

  return (
    <div className="w-full px-4 my-4 sm:my-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-xl border border-current/15 bg-white/95 shadow-sm"
        style={{ fontFamily: 'inherit' }}
      >
        <div className="flex items-center flex-1 px-3 py-1">
          <Search className="w-5 h-5 opacity-50 mr-2 shrink-0" />
          <input
            type="text"
            value={termo}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setTermo(e.target.value);
              onSearch(e.target.value);
            }}
            placeholder="Buscar por profissão, cidade, preço..."
            className="w-full py-2 bg-transparent focus:outline-none text-sm sm:text-base text-gray-900"
            style={{ fontFamily: 'inherit' }}
          />
        </div>
        <button
          type="submit"
          className={`w-full sm:w-auto px-6 py-2.5 rounded-lg font-semibold transition-opacity hover:opacity-90 cursor-pointer ${
            buttonClassName || 'bg-current text-white'
          }`}
          style={{ fontFamily: 'inherit' }}
        >
          Buscar
        </button>
      </form>
    </div>
  );
}
