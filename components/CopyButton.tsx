import React from 'react';

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className={`absolute top-2 right-2 px-2 py-1 text-xs rounded ${
        copied
          ? 'bg-green-600 text-white'
          : 'bg-gray-600 text-gray-200 hover:bg-gray-500'
      } transition-colors duration-200 opacity-50 group-hover:opacity-100`}
      aria-label="Sao chép nội dung"
    >
      {copied ? 'Đã sao chép!' : 'Sao chép'}
    </button>
  );
};

export default CopyButton;
