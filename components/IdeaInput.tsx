import React, { useState } from 'react';

interface IdeaInputProps {
  idea: string;
  setIdea: (idea: string) => void;
  totalDuration: number;
  setTotalDuration: (duration: number) => void;
  selectedStyle: string;
  setSelectedStyle: (style: string) => void;
  cameraMovementStyle: string;
  setCameraMovementStyle: (style: string) => void;
  aspectRatio: string;
  setAspectRatio: (ratio: string) => void;
  negativePrompt: string;
  setNegativePrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const styles = ['Điện ảnh', 'Anime', 'Giả tưởng', 'Khoa học viễn tưởng', 'Kinh dị', 'Tài liệu'];
const cameraMovements = ['Để AI quyết định', 'Chuyển động & Nhanh', 'Chậm & Điện ảnh', 'Cảnh tĩnh'];
const aspectRatios = ['16:9', '9:16', '1:1', '4:3'];

const IdeaInput: React.FC<IdeaInputProps> = ({ 
  idea, 
  setIdea, 
  totalDuration,
  setTotalDuration,
  selectedStyle,
  setSelectedStyle,
  cameraMovementStyle,
  setCameraMovementStyle,
  aspectRatio,
  setAspectRatio,
  negativePrompt,
  setNegativePrompt,
  onGenerate, 
  isLoading 
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-2xl mb-8 border border-gray-700 space-y-6">
      <div>
        <label htmlFor="idea-input" className="block text-lg font-semibold mb-3 text-cyan-300">
          Nhập ý tưởng video của bạn
        </label>
        <textarea
          id="idea-input"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Ví dụ: Một phi hành gia đơn độc khám phá một cổ vật ngoài hành tinh phát sáng trên một mặt trăng hoang vắng."
          className="w-full h-32 p-4 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 resize-none text-gray-200 placeholder-gray-500"
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
              <label htmlFor="duration-input" className="block text-base font-semibold mb-3 text-cyan-300">
                Tổng thời lượng video (giây)
              </label>
              <input
                id="duration-input"
                type="number"
                value={totalDuration}
                onChange={(e) => setTotalDuration(Math.max(8, parseInt(e.target.value, 10) || 0))}
                min="8"
                step="1"
                className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 text-gray-200"
                disabled={isLoading}
              />
          </div>
          <div>
              <label className="block text-base font-semibold mb-3 text-cyan-300">
                Chọn phong cách
              </label>
              <div className="flex flex-wrap gap-2">
                {styles.map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    disabled={isLoading}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 disabled:opacity-50 ${
                      selectedStyle === style
                        ? 'bg-cyan-500 text-white shadow-md'
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
          </div>
      </div>
      
      {/* Advanced Options Toggle */}
      <div>
        <button onClick={() => setShowAdvanced(!showAdvanced)} className="text-cyan-400 hover:text-cyan-300 transition-colors duration-200 flex items-center space-x-2">
          <span>Tùy chọn Nâng cao</span>
          <svg className={`w-5 h-5 transition-transform duration-300 ${showAdvanced ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Advanced Options Section */}
      {showAdvanced && (
        <div className="border-t border-gray-700 pt-6 space-y-6 animate-fade-in">
          {/* Camera Movement */}
          <div>
            <label className="block text-base font-semibold mb-3 text-cyan-300">
              Phong cách Chuyển động Máy quay
            </label>
            <select
                value={cameraMovementStyle}
                onChange={(e) => setCameraMovementStyle(e.target.value)}
                disabled={isLoading}
                className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 text-gray-200"
              >
              {cameraMovements.map(style => <option key={style} value={style}>{style}</option>)}
            </select>
          </div>
          
          {/* Aspect Ratio */}
          <div>
            <label className="block text-base font-semibold mb-3 text-cyan-300">
              Tỷ lệ Khung hình
            </label>
            <div className="flex flex-wrap gap-2">
              {aspectRatios.map(ratio => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  disabled={isLoading}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 disabled:opacity-50 ${
                    aspectRatio === ratio
                      ? 'bg-cyan-500 text-white shadow-md'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Negative Prompt */}
          <div>
            <label htmlFor="negative-prompt-input" className="block text-base font-semibold mb-3 text-cyan-300">
              Prompt Phủ định (Tùy chọn)
            </label>
            <input
              id="negative-prompt-input"
              type="text"
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              placeholder="Ví dụ: mờ, biến dạng, xấu, giải phẫu xấu"
              className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 text-gray-200 placeholder-gray-500"
              disabled={isLoading}
            />
          </div>
        </div>
      )}

      <button
        onClick={onGenerate}
        disabled={isLoading || !idea.trim()}
        className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Đang tạo kịch bản...
          </>
        ) : (
          'Tạo kịch bản'
        )}
      </button>
    </div>
  );
};

export default IdeaInput;