import { useRef } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';

type SearchProps = {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
};

export function Search({ searchQuery, setSearchQuery }: SearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleReset = () => {
    setSearchQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-5 mb-8">
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-12 py-3 text-base border-2 border-gray-200 rounded-lg outline-none transition-colors focus:border-indigo-500"
          placeholder="Search puppies by trait..."
        />
        {searchQuery && (
          <button
            onClick={handleReset}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Clear search"
          >
            <X size={20} />
          </button>
        )}
      </div>
    </div>
  );
}

