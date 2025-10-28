import React from 'react';
import { GenerateIcon, LoadingSpinnerIcon } from './icons';

interface PromptInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  isLoading: boolean;
  onExampleSelect: (exampleText: string) => void;
}

const examples = [
  "Ảnh một phi hành gia cưỡi ngựa trên sao Hỏa",
  "Tóm tắt bài báo về biến đổi khí hậu",
  "Viết một bài thơ haiku về mùa thu",
  "Công thức nấu món mì Ý carbonara",
];

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onSubmit, isLoading, onExampleSelect }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 sticky top-8 shadow-lg backdrop-blur-sm">
      <h2 className="text-xl font-bold mb-4 text-gray-200">Ý tưởng của bạn</h2>
      <p className="text-sm text-gray-400 mb-4">
        Nhập một từ khóa hoặc mô tả ngắn. Sử dụng Ctrl+Enter để gửi.
      </p>
      <textarea
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        placeholder="ví dụ: logo cho một quán cà phê cổ điển"
        className="w-full h-48 p-3 bg-gray-900 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200 resize-none"
        disabled={isLoading}
      />
      <div className="mt-4">
        <p className="text-xs text-gray-500 mb-2">Hoặc thử một ví dụ:</p>
        <div className="flex flex-wrap gap-2">
          {examples.map((example) => (
            <button
              key={example}
              onClick={() => onExampleSelect(example)}
              disabled={isLoading}
              className="px-3 py-1 bg-gray-700/50 border border-gray-600 text-gray-300 rounded-full text-xs hover:bg-gray-700 hover:border-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={onSubmit}
        disabled={isLoading || !value.trim()}
        className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-lg shadow-md hover:from-teal-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-teal-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <LoadingSpinnerIcon />
            Đang tối ưu...
          </>
        ) : (
          <>
            <GenerateIcon />
            Tạo Prompt
          </>
        )}
      </button>
    </div>
  );
};