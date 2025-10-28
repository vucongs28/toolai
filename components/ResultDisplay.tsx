import React, { useState, useEffect } from 'react';
import { type OptimizedPromptResult } from '../types';
import { CopyIcon, CheckIcon, EnglishPromptIcon, VietnamesePromptIcon, AnalysisIcon, ExportIcon, ShareIcon, NotesIcon } from './icons';

interface ResultDisplayProps {
  result: OptimizedPromptResult | null;
  isLoading: boolean;
  error: string | null;
}

const WelcomeMessage = () => (
    <div className="text-center p-8 bg-gray-800/50 border border-dashed border-gray-700 rounded-xl">
        <h2 className="text-2xl font-bold text-gray-300 mb-2">Chào mừng đến với Trình tối ưu hóa Prompt AI</h2>
        <p className="text-gray-400">Các prompt được tối ưu hóa sẽ xuất hiện ở đây sau khi bạn gửi ý tưởng.</p>
    </div>
);

const LoadingSkeleton = () => (
    <div className="animate-pulse space-y-8">
        <div className="space-y-4">
            <div className="h-8 bg-gray-700 rounded-md w-1/3"></div>
            <div className="h-20 bg-gray-800 rounded-md"></div>
        </div>
        <div className="space-y-4">
            <div className="h-8 bg-gray-700 rounded-md w-1/4"></div>
            <div className="h-28 bg-gray-800 rounded-md"></div>
        </div>
        <div className="space-y-4">
            <div className="h-8 bg-gray-700 rounded-md w-1/4"></div>
            <div className="h-16 bg-gray-800 rounded-md"></div>
        </div>
    </div>
);

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-md transition-colors"
      aria-label="Sao chép vào clipboard"
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </button>
  );
};

const USER_NOTES_STORAGE_KEY = 'prompt-optimizer-user-notes';

const UserNotes = () => {
    const [notes, setNotes] = useState<string>(() => {
        try {
            return localStorage.getItem(USER_NOTES_STORAGE_KEY) || '';
        } catch (e) {
            console.error("Failed to read user notes from localStorage", e);
            return '';
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(USER_NOTES_STORAGE_KEY, notes);
        } catch (e) {
            console.error("Failed to save user notes to localStorage", e);
        }
    }, [notes]);

    return (
        <div className="mt-8">
            <h2 className="flex items-center gap-3 text-2xl font-bold mb-4 text-gray-100">
                <NotesIcon />
                Ghi chú & Mẹo
            </h2>
            <div className="bg-gray-800/60 p-4 border border-gray-700 rounded-xl">
                 <p className="text-sm text-gray-400 mb-3">
                    Sử dụng không gian này để ghi lại các mẹo về prompt engineering, những điều cần nhớ, hoặc các ý tưởng để tinh chỉnh kết quả của bạn.
                </p>
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ví dụ: 'Luôn chỉ định góc nhìn (ví dụ: cận cảnh, góc rộng)...'"
                    className="w-full h-36 p-3 bg-gray-900 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-200 resize-y"
                    aria-label="Ghi chú cá nhân"
                />
                <p className="text-xs text-gray-500 mt-2">Nội dung sẽ được tự động lưu vào trình duyệt của bạn.</p>
            </div>
        </div>
    );
};


const ResultContent: React.FC<{ result: OptimizedPromptResult }> = ({ result }) => {
  const [shareCopied, setShareCopied] = React.useState(false);
  
  const analysisItems = [
      { label: "Vai trò", value: result.analysis.role },
      { label: "Mục đích", value: result.analysis.purpose },
      { label: "Dữ liệu đầu vào", value: result.analysis.inputData },
      { label: "Ngữ cảnh", value: result.analysis.context },
      { label: "Định dạng và phong cách", value: result.analysis.formatAndStyle },
      { label: "Lưu ý và hạn chế", value: result.analysis.notesAndConstraints },
  ];

  const formatResultForExport = (res: OptimizedPromptResult): string => {
    return `
=========================================
      PROMPT TỐI ƯU HÓA
=========================================

--- PHÂN TÍCH ---
Vai trò: ${res.analysis.role}
Mục đích: ${res.analysis.purpose}
Dữ liệu đầu vào: ${res.analysis.inputData}
Ngữ cảnh: ${res.analysis.context}
Định dạng và phong cách: ${res.analysis.formatAndStyle}
Lưu ý và hạn chế: ${res.analysis.notesAndConstraints}

--- PROMPT (TIẾNG VIỆT) ---
${res.vietnamesePrompt}

--- PROMPT (TIẾNG ANH) ---
${res.englishPrompt}
`.trim();
  };

  const handleExport = () => {
    const content = formatResultForExport(result);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'prompt-toi-uu-hoa.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    const content = formatResultForExport(result);
    navigator.clipboard.writeText(content);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="flex items-center gap-3 text-2xl font-bold mb-4 text-gray-100">
            <AnalysisIcon />
            Phân tích Prompt
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analysisItems.map(item => (
                <div key={item.label} className="bg-gray-800/60 p-4 border border-gray-700 rounded-lg">
                    <h3 className="font-semibold text-teal-400">{item.label}</h3>
                    <p className="text-gray-300 mt-1 text-sm">{item.value}</p>
                </div>
            ))}
        </div>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleExport}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-700/60 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-colors"
          >
            <ExportIcon />
            Xuất ra tệp .txt
          </button>
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-700/60 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-colors relative"
          >
            {shareCopied ? (
              <>
                <CheckIcon />
                Đã sao chép để chia sẻ!
              </>
            ) : (
              <>
                <ShareIcon />
                Sao chép để chia sẻ
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="relative bg-gray-800/60 p-6 border border-gray-700 rounded-xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold mb-4 text-gray-100">
          <VietnamesePromptIcon />
          Prompt đã tối ưu (Tiếng Việt)
        </h2>
        <p className="text-gray-200 whitespace-pre-wrap leading-relaxed">{result.vietnamesePrompt}</p>
        <CopyButton textToCopy={result.vietnamesePrompt} />
      </div>

      <div className="relative bg-gray-800/60 p-6 border border-gray-700 rounded-xl">
        <h2 className="flex items-center gap-3 text-2xl font-bold mb-4 text-gray-100">
          <EnglishPromptIcon />
          Prompt đã tối ưu (Tiếng Anh)
        </h2>
        <p className="font-mono text-teal-300 bg-gray-900 p-4 rounded-md whitespace-pre-wrap leading-relaxed">{result.englishPrompt}</p>
        <CopyButton textToCopy={result.englishPrompt} />
      </div>
    </div>
  );
};


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error }) => {
  const renderMainContent = () => {
    if (isLoading) {
      return <LoadingSkeleton />;
    }
  
    if (error) {
      return (
        <div className="text-center p-8 bg-red-900/20 border border-red-500 rounded-xl">
          <h2 className="text-xl font-bold text-red-400">Lỗi</h2>
          <p className="text-red-300 mt-2">{error}</p>
        </div>
      );
    }
  
    if (!result) {
        return <WelcomeMessage />;
    }

    return <ResultContent result={result} />;
  }

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 sm:p-6 shadow-lg backdrop-blur-sm">
      {renderMainContent()}
      {!isLoading && <UserNotes />}
    </div>
  );
};
