
export interface AIModel {
  id: string;
  name: string;
  task: string;
  size: string;
  requirements: string;
  description: string;
}

export interface EmbeddedDevice {
  id: string;
  name: string;
  cpu: string;
  ram: string;
  accelerator: string;
  storage: string;
}

export interface AnalysisResult {
  compatibilityScore: number;
  summary: string;
  performanceEstimate: {
    metric: string;
    value: string;
  };
  challenges: string[];
  optimizationTips: string[];
  deploymentScript: string;
}
