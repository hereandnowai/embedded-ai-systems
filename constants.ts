
import { AIModel, EmbeddedDevice } from './types';

export const AI_MODELS: AIModel[] = [
  {
    id: 'mobilenet_v3',
    name: 'MobileNetV3-Small',
    task: 'Image Classification',
    size: '11 MB',
    requirements: 'TensorFlow Lite, 1GB+ RAM',
    description: 'A lightweight, fast model for accurate image classification on mobile and embedded devices.',
  },
  {
    id: 'yolov7_tiny',
    name: 'YOLOv7-tiny',
    task: 'Object Detection',
    size: '12 MB',
    requirements: 'PyTorch/ONNX, 2GB+ RAM, GPU optional',
    description: 'A tiny version of the YOLOv7 model, offering a great balance of speed and accuracy for real-time object detection.',
  },
  {
    id: 'deep_speech_2',
    name: 'DeepSpeech 2',
    task: 'Speech-to-Text',
    size: '45 MB',
    requirements: 'TensorFlow, 2GB+ RAM, powerful CPU',
    description: 'An end-to-end speech recognition model known for its high accuracy in noisy environments.',
  },
  {
    id: 'face_ssd',
    name: 'Face-SSD',
    task: 'Face Detection',
    size: '2.5 MB',
    requirements: 'Caffe/ONNX, 512MB+ RAM',
    description: 'A Single Shot MultiBox Detector (SSD) model optimized for fast and accurate face detection.',
  },
];

export const EMBEDDED_DEVICES: EmbeddedDevice[] = [
  {
    id: 'rpi4',
    name: 'Raspberry Pi 4',
    cpu: 'Quad-core Cortex-A72',
    ram: '4 GB',
    accelerator: 'None (CPU only)',
    storage: '32 GB MicroSD',
  },
  {
    id: 'jetson_nano',
    name: 'NVIDIA Jetson Nano',
    cpu: 'Quad-core ARM A57',
    ram: '4 GB',
    accelerator: '128-core Maxwell GPU',
    storage: '64 GB MicroSD',
  },
  {
    id: 'esp32_s3',
    name: 'ESP32-S3',
    cpu: 'Dual-core Xtensa LX7',
    ram: '512 KB',
    accelerator: 'Vector instructions for AI',
    storage: '16 MB Flash',
  },
  {
    id: 'coral_dev_mini',
    name: 'Google Coral Dev Board Mini',
    cpu: 'Quad-core Cortex-A53',
    ram: '2 GB',
    accelerator: 'Edge TPU (4 TOPS)',
    storage: '8 GB eMMC',
  },
];
