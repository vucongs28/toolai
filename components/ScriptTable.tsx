import React from 'react';
import { Scene } from '../types';
import SceneCard from './SceneCard';

const ScriptTable: React.FC<{ scenes: Scene[] }> = ({ scenes }) => {
  return (
    <div className="mt-8 flow-root">
       <h2 className="text-2xl font-bold mb-6 text-center text-cyan-300 tracking-wide">Bảng phân cảnh kịch bản</h2>
      <div className="-my-2 overflow-x-auto">
        <div className="inline-block min-w-full py-2 align-middle">
          <div className="space-y-8">
            {scenes.map((scene) => (
              <SceneCard key={scene.sceneNumber} scene={scene} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScriptTable;
