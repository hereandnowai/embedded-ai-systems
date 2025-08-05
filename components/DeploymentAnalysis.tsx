
import React from 'react';
import { AnalysisResult } from '../types';
import CodeBlock from './CodeBlock';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';

interface DeploymentAnalysisProps {
  isLoading: boolean;
  result: AnalysisResult | null;
}

const SkeletonLoader: React.FC = () => (
    <div className="animate-pulse-fast space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-24 bg-brand-surface rounded-lg"></div>
            <div className="h-24 bg-brand-surface rounded-lg"></div>
            <div className="h-24 bg-brand-surface rounded-lg"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
                <div className="h-8 bg-brand-surface rounded-lg w-1/3"></div>
                <div className="h-4 bg-brand-surface rounded"></div>
                <div className="h-4 bg-brand-surface rounded"></div>
                <div className="h-4 bg-brand-surface rounded"></div>
            </div>
            <div className="space-y-3">
                <div className="h-8 bg-brand-surface rounded-lg w-1/3"></div>
                <div className="h-4 bg-brand-surface rounded"></div>
                <div className="h-4 bg-brand-surface rounded"></div>
                <div className="h-4 bg-brand-surface rounded"></div>
            </div>
        </div>
        <div>
            <div className="h-8 bg-brand-surface rounded-lg w-1/4 mb-3"></div>
            <div className="h-64 bg-brand-surface rounded-lg"></div>
        </div>
    </div>
);

const ScoreGauge: React.FC<{ score: number }> = ({ score }) => {
    const circumference = 2 * Math.PI * 52;
    const offset = circumference - (score / 100) * circumference;
    const color = score > 50 ? 'text-brand-primary' : 'text-red-400';

    return (
        <div className="relative flex items-center justify-center w-32 h-32">
            <svg className="transform -rotate-90" width="128" height="128">
                <circle
                    className="text-brand-border"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r="52"
                    cx="64"
                    cy="64"
                />
                <circle
                    className={color}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="52"
                    cx="64"
                    cy="64"
                    style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
                />
            </svg>
            <span className="absolute text-3xl font-bold text-brand-text-light">{score}</span>
        </div>
    );
};


const DeploymentAnalysis: React.FC<DeploymentAnalysisProps> = ({ isLoading, result }) => {
  if (isLoading) {
    return <SkeletonLoader />;
  }

  if (!result) {
    return (
        <div className="text-center py-16 px-6 bg-brand-surface rounded-lg border-2 border-dashed border-brand-border">
            <h3 className="text-xl font-semibold text-brand-text-medium">Analysis Results Will Appear Here</h3>
            <p className="text-brand-text-dark mt-2">After selecting a model and device, click "Analyze Deployment" to begin.</p>
        </div>
    );
  }

  return (
    <div className="bg-brand-surface p-8 rounded-lg shadow-2xl space-y-8">
        <div>
            <h3 className="text-3xl font-bold mb-6 text-brand-text-light text-center">Deployment Analysis Report</h3>
            <p className="text-center text-brand-text-medium text-lg border-t border-b border-brand-border py-4">{result.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
            <div className="bg-slate-800/50 p-6 rounded-lg flex flex-col items-center justify-center">
                <h4 className="text-lg font-semibold mb-2 text-brand-primary">Compatibility Score</h4>
                <ScoreGauge score={result.compatibilityScore} />
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg flex flex-col items-center justify-center">
                <h4 className="text-lg font-semibold mb-2 text-brand-primary">Performance Estimate</h4>
                <p className="text-4xl font-bold text-brand-text-light">{result.performanceEstimate.value}</p>
                <p className="text-brand-text-dark">{result.performanceEstimate.metric}</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg md:col-span-2 lg:col-span-1">
                 <h4 className="text-lg font-semibold mb-2 text-brand-primary">Key Considerations</h4>
                 <p className="text-brand-text-medium text-left">
                    {result.compatibilityScore > 75 ? "High compatibility. Deployment should be straightforward." :
                     result.compatibilityScore > 50 ? "Moderate compatibility. Some optimizations may be needed." :
                     "Low compatibility. Significant challenges expected. Requires careful optimization."}
                 </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h4 className="text-xl font-bold mb-3 text-red-400 flex items-center">
                    <ExclamationTriangleIcon className="w-6 h-6 mr-2" /> Potential Challenges
                </h4>
                <ul className="list-disc list-inside space-y-2 text-brand-text-medium pl-2">
                    {result.challenges.map((challenge, index) => <li key={index}>{challenge}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="text-xl font-bold mb-3 text-brand-primary flex items-center">
                    <CheckCircleIcon className="w-6 h-6 mr-2" /> Optimization Tips
                </h4>
                <ul className="list-disc list-inside space-y-2 text-brand-text-medium pl-2">
                    {result.optimizationTips.map((tip, index) => <li key={index}>{tip}</li>)}
                </ul>
            </div>
        </div>
        
        <div>
            <h4 className="text-xl font-bold mb-3 text-brand-primary">Sample Deployment Script</h4>
            <CodeBlock code={result.deploymentScript} />
        </div>
    </div>
  );
};

export default DeploymentAnalysis;