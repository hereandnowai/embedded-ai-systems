
import React, { useState, useMemo } from 'react';
import { AI_MODELS, EMBEDDED_DEVICES } from './constants';
import { AIModel, AnalysisResult, EmbeddedDevice } from './types';
import { getDeploymentAnalysis } from './services/geminiService';
import Header from './components/Header';
import ModelSelector from './components/ModelSelector';
import DeviceSelector from './components/DeviceSelector';
import DeploymentAnalysis from './components/DeploymentAnalysis';
import { DeployIcon } from './components/icons/DeployIcon';
import Footer from './components/Footer';

export default function App() {
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const selectedModel = useMemo(
    () => AI_MODELS.find((m) => m.id === selectedModelId),
    [selectedModelId]
  );

  const selectedDevice = useMemo(
    () => EMBEDDED_DEVICES.find((d) => d.id === selectedDeviceId),
    [selectedDeviceId]
  );

  const handleDeployClick = async () => {
    if (!selectedModel || !selectedDevice) {
      setError('Please select both a model and a device before deploying.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await getDeploymentAnalysis(selectedModel, selectedDevice);
      setAnalysisResult(result);
    } catch (e: any) {
      console.error(e);
      setError(`Failed to get deployment analysis. Please ensure your API key is configured correctly. Error: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-grow">
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-brand-text-light tracking-tight">Embedded AI Systems</h2>
            <p className="mt-2 text-lg text-brand-text-medium max-w-2xl mx-auto">
                Select an AI model and a target system to generate a detailed deployment analysis.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <ModelSelector
                models={AI_MODELS}
                selectedId={selectedModelId}
                onSelect={setSelectedModelId}
            />
            <DeviceSelector
                devices={EMBEDDED_DEVICES}
                selectedId={selectedDeviceId}
                onSelect={setSelectedDeviceId}
            />
        </div>

        <div className="text-center my-10">
            <button
                onClick={handleDeployClick}
                disabled={!selectedModelId || !selectedDeviceId || isLoading}
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-secondary text-brand-text-light font-bold text-lg rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:opacity-90 disabled:bg-brand-border disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-brand-primary/50"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing...
                    </>
                ) : (
                    <>
                        <DeployIcon className="mr-3 h-6 w-6" />
                        Analyze Deployment
                    </>
                )}
            </button>
        </div>

        {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg relative text-center" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        <DeploymentAnalysis
            isLoading={isLoading}
            result={analysisResult}
        />
      </main>
      <Footer />
    </div>
  );
}
