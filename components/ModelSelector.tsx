
import React from 'react';
import { AIModel } from '../types';
import { TaskIcon } from './icons/TaskIcon';
import { CodeIcon } from './icons/CodeIcon';

interface ModelSelectorProps {
  models: AIModel[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({ models, selectedId, onSelect }) => {
  return (
    <div className="bg-brand-surface rounded-lg p-6 shadow-xl h-full">
      <h3 className="text-2xl font-bold mb-4 text-brand-primary">1. Select AI Model</h3>
      <div className="space-y-4">
        {models.map((model) => (
          <div
            key={model.id}
            onClick={() => onSelect(model.id)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              selectedId === model.id
                ? 'bg-brand-primary/20 border-brand-primary'
                : 'bg-slate-800/50 border-brand-border hover:border-brand-secondary'
            }`}
          >
            <h4 className="font-bold text-lg text-brand-text-light">{model.name}</h4>
            <p className="text-sm text-brand-text-medium mb-2">{model.description}</p>
            <div className="flex items-center text-xs text-brand-text-dark space-x-4">
                <span className="flex items-center"><TaskIcon className="w-4 h-4 mr-1"/>{model.task}</span>
                <span className="flex items-center"><CodeIcon className="w-4 h-4 mr-1"/>{model.size}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModelSelector;