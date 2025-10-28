import React, { useState, useMemo } from 'react';
import { type HistoryItem } from '../types';
import { HistoryIcon, TrashIcon, SearchIcon } from './icons';

interface HistoryListProps {
  history: HistoryItem[];
  onSelectItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onClearHistory: () => void;
  selectedId: string | null;
}

type SortOrder = 'newest' | 'oldest' | 'az' | 'za';

export const HistoryList: React.FC<HistoryListProps> = ({ history, onSelectItem, onDeleteItem, onClearHistory, selectedId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [isAdvancedSearch, setIsAdvancedSearch] = useState(false);

  const processedHistory = useMemo(() => {
    let sorted = [...history];

    // 1. Sắp xếp mảng
    sorted.sort((a, b) => {
        switch (sortOrder) {
            case 'oldest':
                return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
            case 'az':
                return a.userInput.localeCompare(b.userInput);
            case 'za':
                return b.userInput.localeCompare(a.userInput);
            case 'newest':
            default:
                return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        }
    });

    // 2. Lọc mảng đã sắp xếp
    if (!searchTerm.trim()) {
        return sorted;
    }

    const lowercasedTerm = searchTerm.toLowerCase();

    return sorted.filter(item => {
        const inUserInput = item.userInput.toLowerCase().includes(lowercasedTerm);
        if (!isAdvancedSearch) {
            return inUserInput;
        }
        
        // Tìm kiếm nâng cao
        const inVietnamesePrompt = item.result.vietnamesePrompt.toLowerCase().includes(lowercasedTerm);
        const inEnglishPrompt = item.result.englishPrompt.toLowerCase().includes(lowercasedTerm);
        
        return inUserInput || inVietnamesePrompt || inEnglishPrompt;
    });
  }, [history, searchTerm, sortOrder, isAdvancedSearch]);

  const searchPlaceholder = isAdvancedSearch
    ? "Tìm trong prompt gốc & kết quả..."
    : "Tìm kiếm trong lịch sử...";

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-300">
          <HistoryIcon />
          Lịch sử
        </h3>
        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center gap-1.5 px-2 py-1 text-xs text-gray-500 rounded-md hover:text-red-400 hover:bg-red-500/10 transition-colors"
            aria-label="Xóa toàn bộ lịch sử"
          >
            <TrashIcon />
            Xóa tất cả
          </button>
        )}
      </div>
      
      {history.length === 0 ? (
        <div className="text-sm text-gray-500 text-center p-4 bg-gray-800/50 border border-gray-700 rounded-lg">
          <p>Chưa có prompt nào được tạo.</p>
          <p className="mt-1">Lịch sử của bạn sẽ xuất hiện ở đây.</p>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-3">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <SearchIcon />
              </span>
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg py-2 pl-10 pr-4 text-sm text-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
              />
            </div>
            
            <div className="flex items-center justify-between gap-3 text-sm">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="advanced-search"
                  checked={isAdvancedSearch}
                  onChange={(e) => setIsAdvancedSearch(e.target.checked)}
                  className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-teal-500 focus:ring-teal-600"
                />
                <label htmlFor="advanced-search" className="text-gray-400 select-none cursor-pointer">
                  Tìm kiếm nâng cao
                </label>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-order" className="text-gray-400">Sắp xếp:</label>
                <select
                  id="sort-order"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="bg-gray-900 border border-gray-600 rounded-md py-1 px-2 text-xs text-gray-200 focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="oldest">Cũ nhất</option>
                  <option value="az">A-Z</option>
                  <option value="za">Z-A</option>
                </select>
              </div>
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto bg-gray-800/50 border border-gray-700 rounded-lg p-2 space-y-1">
            {processedHistory.length > 0 ? (
              processedHistory.map((item) => (
                <div
                  key={item.id}
                  className={`w-full text-left p-2.5 rounded-md transition-colors duration-200 flex justify-between items-center group ${
                    selectedId === item.id
                      ? 'bg-teal-500/20'
                      : 'hover:bg-gray-700/50'
                  }`}
                >
                  <button
                    onClick={() => onSelectItem(item.id)}
                    className={`flex-grow text-left ${
                      selectedId === item.id ? 'text-teal-300' : 'text-gray-400 group-hover:text-gray-200'
                    }`}
                  >
                    <p className="font-medium truncate text-sm">{item.userInput}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.timestamp).toLocaleString('vi-VN', {
                          day: '2-digit', month: '2-digit', year: 'numeric', 
                          hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteItem(item.id);
                    }}
                    className="ml-2 p-1.5 text-gray-500 rounded-md hover:text-red-400 hover:bg-red-500/10 focus:outline-none focus:ring-2 focus:ring-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    aria-label={`Xóa prompt "${item.userInput}"`}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))
            ) : (
                <div className="text-center text-sm text-gray-500 py-4">
                    <p>Không tìm thấy kết quả nào.</p>
                </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};