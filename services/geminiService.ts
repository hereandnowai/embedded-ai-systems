
import { GoogleGenAI, Type } from "@google/genai";
import { AIModel, EmbeddedDevice, AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    compatibilityScore: {
      type: Type.NUMBER,
      description: "A score from 0 to 100 indicating how compatible the model is with the device.",
    },
    summary: {
      type: Type.STRING,
      description: "A brief one or two-sentence summary of the deployment feasibility and key considerations.",
    },
    performanceEstimate: {
      type: Type.OBJECT,
      properties: {
        metric: {
          type: Type.STRING,
          description: "The primary performance metric, e.g., 'Inference Time (ms)' or 'Frames Per Second (FPS)'.",
        },
        value: {
          type: Type.STRING,
          description: "The estimated value for the metric, e.g., '80-120' or '15-25'.",
        },
      },
      required: ["metric", "value"],
    },
    challenges: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of potential challenges when deploying this model to the device.",
    },
    optimizationTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of actionable optimization tips for better performance.",
    },
    deploymentScript: {
      type: Type.STRING,
      description: "A simple, well-commented Python deployment script using a suitable framework like TensorFlow Lite or ONNX Runtime. The script should be complete, runnable, and include placeholder model/data loading.",
    },
  },
  required: ["compatibilityScore", "summary", "performanceEstimate", "challenges", "optimizationTips", "deploymentScript"],
};

export const getDeploymentAnalysis = async (model: AIModel, device: EmbeddedDevice): Promise<AnalysisResult> => {

  const prompt = `
    You are an expert in embedded AI systems. Analyze the deployment of the following AI model on the specified embedded device.

    **AI Model:**
    - Name: ${model.name} (${model.id})
    - Task: ${model.task}
    - Size: ${model.size}
    - Requirements: ${model.requirements}
    - Description: ${model.description}

    **Embedded Device:**
    - Name: ${device.name} (${device.id})
    - CPU: ${device.cpu}
    - RAM: ${device.ram}
    - Accelerator: ${device.accelerator}
    - Storage: ${device.storage}

    Provide your analysis in JSON format based on the provided schema.
    The compatibility score should reflect memory constraints, compute power, and model requirements.
    The performance estimate must be realistic for the given hardware.
    The challenges and tips should be specific to this model-device pairing.
    The Python deployment script should be practical for a demonstration, using a common library like TensorFlow Lite or ONNX Runtime.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{text: prompt}],
        config: {
            responseMimeType: 'application/json',
            responseSchema: schema,
            temperature: 0.3,
        },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as AnalysisResult;

  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to generate analysis from AI service.");
  }
};
