import React from 'react';

const Loader: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center p-8 bg-gray-700 rounded-lg">
            <div className="w-16 h-16 border-4 border-purple-400 border-dashed rounded-full animate-spin border-t-transparent"></div>
            <p className="mt-4 text-lg text-gray-300">Đang tạo...</p>
        </div>
    );
};

export default Loader;