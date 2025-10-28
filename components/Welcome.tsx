
import React from 'react';

// FIX: Changed the type of the `icon` prop from `JSX.Element` to `React.ReactNode` to resolve the "Cannot find namespace 'JSX'" error.
const Feature: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-gray-800 flex items-center justify-center border border-gray-700">
            {icon}
        </div>
        <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 text-gray-400">{description}</p>
        </div>
    </div>
);

const Welcome: React.FC = () => {
    return (
        <div className="mt-8 p-8 bg-gray-800/50 border border-gray-700 rounded-lg">
            <h2 className="text-center text-2xl font-bold text-cyan-300 mb-4">Chào mừng đến với Chuyên gia Kịch bản Video AI</h2>
            <p className="text-center text-gray-300 mb-8 max-w-2xl mx-auto">
                Chỉ cần nhập ý tưởng video của bạn ở trên, tôi sẽ biến nó thành một bảng phân cảnh chuyên nghiệp, chi tiết từng cảnh, kèm theo các prompt được tối ưu hóa cho các công cụ tạo AI hàng đầu hiện nay.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <Feature 
                    title="Bảng phân cảnh chi tiết"
                    description="Nhận bản phân tích đầy đủ ý tưởng của bạn thành các cảnh được định giờ với mô tả chi tiết về hành động, bối cảnh và góc máy."
                    icon={<svg className="h-6 w-6 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                />
                 <Feature 
                    title="Prompt ảnh tối ưu"
                    description="Nhận các prompt được tinh chỉnh cho 'Whisk AI' để tạo ra hình ảnh tuyệt đẹp, siêu thực cho mỗi cảnh."
                    icon={<svg className="h-6 w-6 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                />
                 <Feature 
                    title="Prompt chuyển động chính xác"
                    description="Nhận hướng dẫn cụ thể cho 'Veo 3.1' để làm cho hình ảnh tĩnh của bạn trở nên sống động với các chuyển động máy quay và hiệu ứng điện ảnh."
                    icon={<svg className="h-6 w-6 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                />
            </div>
        </div>
    );
};

export default Welcome;
