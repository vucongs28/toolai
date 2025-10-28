
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-12">
      <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-gray-300">Đang tạo kịch bản đậm chất điện ảnh...</p>
      <p className="text-sm text-gray-500">Quá trình này có thể mất một chút thời gian.</p>
    </div>
  );
};

export default LoadingSpinner;
