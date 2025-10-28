import React, { useState } from 'react';
import { Scene } from '../types';
import CopyButton from './CopyButton';

type Tab = 'description' | 'imagePrompt' | 'motionPrompt' | 'veoJsonPrompt';

const SceneCard: React.FC<{ scene: Scene }> = ({ scene }) => {
    const [activeTab, setActiveTab] = useState<Tab>('description');

    const tabs: { id: Tab; label: string }[] = [
        { id: 'description', label: 'Mô tả' },
        { id: 'imagePrompt', label: 'Prompt Ảnh' },
        { id: 'motionPrompt', label: 'Prompt Chuyển động' },
        { id: 'veoJsonPrompt', label: 'Prompt JSON' },
    ];

    const renderContent = () => {
        const content = scene[activeTab];
        const isJson = activeTab === 'veoJsonPrompt';
        
        let displayContent: string;
        if (isJson) {
            try {
                // Prettify the JSON string
                displayContent = JSON.stringify(JSON.parse(content), null, 2);
            } catch (e) {
                console.error("Failed to parse JSON:", content);
                displayContent = "Lỗi định dạng JSON.";
            }
        } else {
            displayContent = content;
        }

        return (
            <div className="relative group bg-gray-900 p-4 rounded-md min-h-[200px]">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap break-words font-mono">
                    <code>{displayContent}</code>
                </pre>
                <CopyButton textToCopy={content} />
            </div>
        );
    };

    return (
        <div className="bg-gray-800/50 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
            {/* Header */}
            <div className="px-6 py-4 bg-gray-800 flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">
                    <span className="text-cyan-400">Phân cảnh {scene.sceneNumber}</span>
                </h3>
                <span className="text-sm font-medium text-gray-400 bg-gray-700 px-3 py-1 rounded-full">{scene.duration}</span>
            </div>
            
            {/* Content with Tabs */}
            <div className="p-6">
                {/* Tab buttons */}
                <div className="mb-4">
                    <div className="sm:hidden">
                         <label htmlFor={`tabs-${scene.sceneNumber}`} className="sr-only">Chọn một tab</label>
                         <select
                            id={`tabs-${scene.sceneNumber}`}
                            name="tabs"
                            className="block w-full rounded-md border-gray-600 bg-gray-700 text-white focus:border-cyan-500 focus:ring-cyan-500"
                            onChange={(e) => setActiveTab(e.target.value as Tab)}
                            value={activeTab}
                         >
                            {tabs.map((tab) => ( <option key={tab.id} value={tab.id}>{tab.label}</option>))}
                         </select>
                    </div>
                    <div className="hidden sm:block">
                        <div className="border-b border-gray-700">
                            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        aria-current={activeTab === tab.id ? 'page' : undefined}
                                        className={`
                                            ${activeTab === tab.id ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'}
                                            whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-t-sm
                                        `}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>

                {/* Tab content */}
                {renderContent()}
            </div>
        </div>
    );
};

export default SceneCard;
