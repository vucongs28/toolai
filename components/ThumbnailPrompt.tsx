import React from 'react';
import CopyButton from './CopyButton';

interface ThumbnailPromptProps {
  prompt: string;
}

const ThumbnailPrompt: React.FC<ThumbnailPromptProps> = ({ prompt }) => {
  return (
    <div className="my-8 bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-gray-700">
      <h2 className="text-xl font-bold mb-4 text-center text-cyan-300 tracking-wide flex items-center justify-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Prompt Tạo Thumbnail Video
      </h2>
      <div className="relative group bg-gray-900 p-4 rounded-md">
        <pre className="text-sm text-gray-300 whitespace-pre-wrap break-words font-mono">
          <code>{prompt}</code>
        </pre>
        <CopyButton textToCopy={prompt} />
      </div>
    </div>
  );
};

export default ThumbnailPrompt;
