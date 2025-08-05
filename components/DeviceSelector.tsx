
import React from 'react';
import { EmbeddedDevice } from '../types';
import { CpuChipIcon } from './icons/CpuChipIcon';
import { MemoryChipIcon } from './icons/MemoryChipIcon';
import { GpuChipIcon } from './icons/GpuChipIcon';
import { StorageIcon } from './icons/StorageIcon';

interface DeviceSelectorProps {
  devices: EmbeddedDevice[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const DeviceSelector: React.FC<DeviceSelectorProps> = ({ devices, selectedId, onSelect }) => {
  return (
    <div className="bg-brand-surface rounded-lg p-6 shadow-xl h-full">
      <h3 className="text-2xl font-bold mb-4 text-brand-primary">2. Select Target Device</h3>
      <div className="space-y-4">
        {devices.map((device) => (
          <div
            key={device.id}
            onClick={() => onSelect(device.id)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              selectedId === device.id
                ? 'bg-brand-primary/20 border-brand-primary'
                : 'bg-slate-800/50 border-brand-border hover:border-brand-secondary'
            }`}
          >
            <h4 className="font-bold text-lg text-brand-text-light">{device.name}</h4>
            <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-brand-text-medium">
                <div className="flex items-center"><CpuChipIcon className="w-4 h-4 mr-2 text-brand-primary"/><span>{device.cpu}</span></div>
                <div className="flex items-center"><MemoryChipIcon className="w-4 h-4 mr-2 text-brand-primary"/><span>{device.ram} RAM</span></div>
                <div className="flex items-center"><GpuChipIcon className="w-4 h-4 mr-2 text-brand-primary"/><span>{device.accelerator}</span></div>
                <div className="flex items-center"><StorageIcon className="w-4 h-4 mr-2 text-brand-primary"/><span>{device.storage}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeviceSelector;